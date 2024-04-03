import { Toast } from "@douyinfe/semi-ui";
import { useAtom } from "jotai";
import _ from "lodash";

import { closeLegend, openLegend } from "@/event";
import { earth } from "@/globals/earth";
import { layerItemsAtom } from "@/globals/layerItems";
import useT from "@/hooks/use-t";
import { getAtomDetail } from "@/services/search";
import preHandleLayer, { preHandleAtom } from "@/utils/preHandleLayer";

import type { Layer } from "@/typings/layer";

const AddingKeys: Map<string, boolean> = new Map();

export type PropOptions = {
  /** 添加后是否显示 */
  show?: boolean;
  /** 是否显示添加成功/失败信息 */
  showMessage?: boolean;
  /** 添加完成后是否缩放到地图范围，默认不缩放 */
  zoom?: boolean;
  /** 添加到某个id图层下方 */
  topLayerId?: string;
  /** 是否对图层进行后处理, 默认为true */
  preHandle?: boolean;
  autoOpenLegend?: boolean;
};

export const useLayer = (
  options = {
    earth,
    atom: layerItemsAtom,
  },
) => {
  const { earth, atom } = options;
  const [layerManageItems, setLayerManageItems] = useAtom(atom);
  const t = useT("useLayer");

  function showMsg(name: string, motivation: string, bool: boolean = true) {
    if (bool) {
      Toast.success(t("success_motivation", { motivation, name }));
    } else {
      Toast.error(t("failed_to_motivation", { motivation, name }));
    }
  }

  function getLayerById(id: string) {
    const index = layerManageItems?.findIndex((layer) => layer.id === id);
    if (index === -1 || index === undefined) {
      return null;
    }
    return {
      raw: layerManageItems[index],
      index,
    };
  }

  const moveLayerItem = (
    dragLayer: Layer.layerManageItem,
    dropLayer: Layer.layerManageItem,
  ) => {
    if (!earth) return false;
    const bool = Boolean(
      earth.moveLayer(dragLayer.layerObj, dropLayer.layerObj),
    );
    if (bool) {
      // 全局变量移动图层
      const originSourceIndex = layerManageItems.findIndex(
        (item) => item.id === dragLayer.id,
      );
      const originTargetIndex = layerManageItems.findIndex(
        (item) => item.id === dropLayer.id,
      );
      setLayerManageItems((old) => {
        const temp = [...old];
        const item = temp.splice(originSourceIndex, 1);
        temp.splice(originTargetIndex, 0, item[0]);
        return temp;
      });
    }
    return bool;
  };

  async function addAtom(id: number | string, options?: PropOptions) {
    try {
      const res = await getAtomDetail(id);
      if (!res.data.data) return null;

      const layer = preHandleAtom(res.data.data);
      return await addLayer(layer, options);
    } catch (err) {
      if (options?.showMessage !== false) {
        Toast.error(err as any);
      }
    }
  }

  /**
   * 添加图层并处理全局变量
   * @param layer 图层元数据
   * @param options 添加参数，是否显示添加成功信息，是否缩放
   * @returns layerManageItem | null
   */
  async function addLayer(layer: Layer.Layer, options?: PropOptions) {
    if (!earth) return null;
    Toast.destroyAll();
    if (!layer || !layer.url) {
      Toast.create({
        type: "warning",
        content: t("Layer_empty"),
      });
      return null;
    }
    if (!layer.method) {
      Toast.create({
        type: "warning",
        content: t("Layer_missing_method"),
      });
      return null;
    }
    const {
      showMessage = true,
      zoom = true,
      topLayerId,
      show = true,
      autoOpenLegend = true,
    } = { ...options };
    if (getLayerById(layer.id)) {
      if (showMessage) {
        Toast.create({
          type: "warning",
          content: t("Repeatedly_adding_layers", { str: layer.layerName }),
        });
      }
      return null;
    }

    try {
      const layerPro = await preHandleLayer({ ...layer });
      if (!layerPro) return null;

      // 添加到地图
      const lay = await earth.addLayer(layerPro as any);

      if (lay) {
        const layerItem: Layer.layerManageItem = {
          layerName: layer.layerName,
          id: lay.id,
          layer: layerPro,
          layerObj: lay,
          originLayer: layer,
          show,
        };
        lay.show = show;
        if (zoom) lay.zoomTo();
        setLayerManageItems((old) => [layerItem, ...old]);
        if (showMessage) {
          showMsg(layer.layerName, t("increase"));
        }
        if (topLayerId) {
          const topLayer = getLayerById(topLayerId);
          if (topLayer?.raw) moveLayerItem(layerItem, topLayer.raw);
        }
        const whetherOpen =
          (autoOpenLegend && layer.LayerLegend) || layer.method === "tiff";
        if (whetherOpen) {
          openLegend();
        }
        return layerItem;
      }
      if (showMessage) {
        showMsg(layer.layerName, t("increase"), false);
      }
    } catch (e: any) {
      console.error(e);
      Toast.error(e.message);
      if (showMessage) {
        showMsg(layer.layerName, t("increase"), false);
      }
      throw e;
    }
    return null;
  }

  /**
   * 移除图层
   * @param name 图层名
   * @param options 参数：是否显示提示
   * @returns boolean
   */
  async function removeLayer(id: string, options?: PropOptions) {
    if (!earth) return false;
    if (AddingKeys.get(id)) AddingKeys.delete(id);
    Toast.destroyAll();
    const { showMessage } = { showMessage: true, ...options };
    const layer = getLayerById(id);
    if (layer === null) {
      if (showMessage) {
        Toast.create({
          type: "error",
          content: t("layer_not_found"),
        });
      }
      return false;
    }
    const layerName = layer.raw.layerName;
    if (await earth.removeLayer(layer.raw.layerObj)) {
      if (showMessage) {
        showMsg(layerName, t("remove"));
      }
      setLayerManageItems((old) => old.filter((item) => item.id !== id));
      if (window.location.search.includes("legend")) {
        closeLegend();
      }
      return true;
    }

    return false;
  }

  async function removeLayersByNames(names: string[]) {
    const layers = layerManageItems.filter((item) =>
      names.some((name) =>
        item.layerName.toLowerCase().includes(name.toLowerCase()),
      ),
    );
    return removeLayerByIds(layers.map((layer) => layer.id));
  }

  /**
   * 清除所有图层
   * @param ids 图层id集合
   * @returns 未清除的id集合
   */
  async function removeLayerByIds(ids: string[], options?: PropOptions) {
    const { showMessage } = { showMessage: true, ...options };

    const temp: string[] = [];
    Toast.destroyAll();
    if (ids.length === 0) {
      if (showMessage) {
        Toast.create({
          type: "warning",
          content: t("No_layers_removed"),
        });
      }
      return temp;
    }
    let i = 0;
    await Promise.all(
      ids.map(async (id) => {
        if (!(await removeLayer(id, { showMessage: false }))) {
          temp.push(id);
        } else {
          i += 1;
        }
      }),
    );

    if (showMessage) {
      Toast.create({
        type: "success",
        content: t("Successfully_removed_num", { num: i }),
      });
      if (temp.length > 0) {
        Toast.create({
          type: "warning",
          content: t("Removal_failed_num", { num: i }),
        });
      }
    }
    return temp;
  }

  /**
   * 根据id移动图层,将被移动图层插入到目标图层之后
   * @param sourceId 移动图层的id
   * @param tartgetId 目标图层的id
   * @returns boolean
   */
  const moveLayerById = (sourceId: string, tartgetId: string) => {
    const dragLayer = getLayerById(sourceId);
    const dropLayer = getLayerById(tartgetId);
    if (!dragLayer || !dropLayer) {
      return false;
    }
    return moveLayerItem(dragLayer.raw, dropLayer.raw);
  };

  /**
   *
   * @param type 图层类型 矢量/栅格
   * @returns boolean
   */
  const moveLayer = (sourceIndex: number, targetIndex: number) => {
    if (!earth) return false;

    // cesium移动图层
    const dragLayer = layerManageItems[sourceIndex];
    const dropLayer = layerManageItems[targetIndex];
    return moveLayerItem(dragLayer, dropLayer);
  };

  function updateLayer(newLayer: Layer.layerManageItem) {
    const layer = getLayerById(newLayer.id);
    if (layer === null) {
      Toast.create({
        type: "warning",
        content: t("layer_notfound"),
      });
      return;
    }
    setLayerManageItems((old) => {
      const temp = [...old];
      temp[layer.index] = newLayer;
      return temp;
    });
  }

  /**
   * 渲染图层
   * @param id 图层id
   * @param options 渲染配置
   */
  async function renderLayer(id: string, options: Layer.RenderOptions) {
    if (!earth || !options) return false;
    const obj = getLayerById(id);
    if (obj === null) {
      Toast.create({
        type: "warning",
        content: t("layer_notfound"),
      });
      return false;
    }
    const layerItem = obj.raw;

    if (_.isEqual(layerItem.layerObj.renderOptions, options)) {
      return true;
    }

    const newLayer: Layer.Layer = {
      ...layerItem.layer,
      renderOptions: options,
    };

    const { renderOptions: newRenderOptions } = newLayer;

    if (!newRenderOptions) return false;

    try {
      await layerItem.layerObj.render(options);
    } catch (e) {
      console.error(e);
      Toast.warning(`${t("Rendering_failed") + e}`);
    }

    newLayer.renderOptions = newRenderOptions;
    newLayer.method = layerItem.layer.method;
    layerItem.layer = newLayer;
    layerItem.show = true;
    setLayerManageItems((old) => {
      const temp = [...old];
      layerManageItems[obj.index] = layerItem;
      return temp;
    });
    return true;
  }

  /**
   * 重置全局变量
   */
  const resetLayerState = () => {
    setLayerManageItems([]);
  };

  return {
    allLayers: layerManageItems,
    getLayerById,
    addAtom,
    addLayer,
    removeLayer,
    removeLayersByNames,
    removeLayerByIds,
    moveLayerById,
    moveLayer,
    updateLayer,
    renderLayer,
    resetLayerState,
  };
};

import { Toast } from "@douyinfe/semi-ui";
import { useReducer } from "react";

import preHandleLayer from "@/utils/preHandleLayer";

import createGlobalHook from "./create-global-hook";
import { LayerHook } from "./use-layer";

let datasetItems: API.DataSet[] = [];
const useDataSetHook = () => {
  const initLayers: API.DataSet[] = [];
  type reducerAction = {
    type: "add" | "remove" | "replace" | "update";
    item?: API.DataSet;
    index?: number;
    newState?: API.DataSet[];
  };

  function reducer(state: API.DataSet[], action: reducerAction) {
    const { type, item, index, newState } = action;
    switch (type) {
      case "add":
        if (item === undefined) {
          throw new Error("item is undefined");
        }
        return [...state, item];
      case "remove":
        if (item === undefined) {
          throw new Error("index is undefined");
        }
        return state.filter((layer) => layer !== item);
      case "replace":
        if (newState === undefined) {
          throw new Error("newState is undefined");
        }
        return [...newState];
      case "update":
        if (index === undefined || item === undefined) {
          throw new Error("index is undefined");
        }
        state[index] = item;
        return state;
      default:
        throw new Error();
    }
  }

  const [dataSet, dispatch] = useReducer(reducer, initLayers);

  const { addLayer, removeLayer } = LayerHook.useHook();

  const getDatasetById = (id: string) => {
    return datasetItems.find((item) => item.id === id);
  };

  /**
   * 添加数据集
   * @param dataset 数据集名称, id
   * @returns boolean
   */
  const addDataSet = async (
    dataset: API.DataSet,
    options?: {
      showMessage?: boolean;
    },
  ) => {
    const { name, id } = dataset;
    const { showMessage = true } = options ?? {};

    if (!name) return false;
    if (datasetItems.find((item) => item.id === id)) {
      if (showMessage) {
        Toast.destroyAll();
        Toast.create({
          type: "warning",
          content: `数据集已存在`,
        });
      }
      return false;
    }

    const layers: any[] = await Promise.all(dataset.layers.map(preHandleLayer));
    const newLayers = layers.filter((item) => Boolean(item));
    if (newLayers.length) {
      const item = {
        ...dataset,
        layers: newLayers,
      };
      datasetItems.push(item);
      dispatch({
        type: "add",
        item,
      });
      addLayer(layers[0], {
        showMessage: false,
      });
      if (showMessage) {
        Toast.destroyAll();
        Toast.create({
          type: "success",
          content: `数据集添加成功`,
        });
      }
    } else {
      if (showMessage) {
        Toast.destroyAll();
        Toast.create({
          type: "warning",
          content: `数据集为空`,
        });
      }
      return false;
    }
    return true;
  };

  /**
   * 移除数据集
   * @param id 数据集id
   * @returns boolean
   */
  const removeDataSetById = async (id: string) => {
    const dataSetItem = datasetItems.find((item) => item.id === id);
    if (dataSetItem) {
      datasetItems = datasetItems.filter((item) => item !== dataSetItem);
      dispatch({
        type: "remove",
        item: dataSetItem,
      });
      let num = 0;
      await Promise.all(
        dataSetItem.layers.map(async (layer) => {
          if (await removeLayer(layer.id, { showMessage: false })) num += 1;
        }),
      );

      Toast.destroyAll();
      Toast.create({
        type: "success",
        content: `移除${dataSetItem.name}成功`,
      });
      if (num) {
        Toast.create({
          type: "success",
          content: `成功移除了${num}个关联图层`,
        });
      }
      return true;
    }
    Toast.create({
      type: "warning",
      content: `数据集不存在`,
    });
    return false;
  };

  /**
   * 清除所有数据集
   */
  const removeAllDataSet = () => {
    Toast.destroyAll();
    if (datasetItems.length === 0) {
      Toast.create({
        type: "warning",
        content: `没有图层可以移除`,
      });
      return;
    }
    const temp: API.DataSet[] = [];
    let i = 0;
    datasetItems.forEach((item) => {
      if (!removeDataSetById(item.id)) {
        temp.push(item);
      } else {
        i += 1;
      }
    });
    datasetItems = temp;
    dispatch({
      type: "replace",
      newState: temp,
    });
    Toast.create({
      type: "success",
      content: `成功移除了${i}个关联图层`,
    });
    if (temp.length > 0) {
      Toast.create({
        type: "warning",
        content: `有${temp.length}个关联图层移除失败`,
      });
    }
  };

  /**
   * 重置全局变量
   */
  const resetDatasetState = () => {
    datasetItems = [];
    dispatch({
      type: "replace",
      newState: [],
    });
  };

  return {
    dataSet,
    getDatasetById,
    addDataSet,
    removeDataSetById,
    removeAllDataSet,
    resetDatasetState,
  };
};

export const DataSetHook = createGlobalHook(useDataSetHook);

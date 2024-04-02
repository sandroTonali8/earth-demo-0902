import { Toast } from "@douyinfe/semi-ui";
import { useAtom } from "jotai";

import { datasetItemsAtom } from "@/globals/datasetItems";
import useT from "@/hooks/use-t";
import { batchAtomDetail, getDataSetDetail } from "@/services/search";
import preHandleLayer, { preHandleDataSet } from "@/utils/preHandleLayer";

import { useLayer } from "./use-layer";

export const useDataSet = () => {
  const [datasetItems, setDatasetItems] = useAtom(datasetItemsAtom);
  const t = useT("dataSetManage");

  const { addLayer, removeLayer } = useLayer();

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
      addTopLayer?: boolean;
    },
  ) => {
    const { name, id } = dataset;
    const { showMessage = true, addTopLayer = true } = options ?? {};

    if (!name) return false;
    if (datasetItems.find((item) => item.id === id)) {
      if (showMessage) {
        Toast.destroyAll();
        Toast.create({
          type: "warning",
          content: t("dataset_exists"),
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
        originLayers: dataset.layers,
      };
      setDatasetItems((old) => [...old, item]);
      if (addTopLayer)
        addLayer(newLayers[0], {
          showMessage: false,
        });
      if (showMessage) {
        Toast.destroyAll();
        Toast.create({
          type: "success",
          content: t("dataset_add_success"),
        });
      }
    } else {
      if (showMessage) {
        Toast.destroyAll();
        Toast.create({
          type: "warning",
          content: t("dataset_is_empty"),
        });
      }
      return false;
    }
    return true;
  };

  async function removeDataSetByName(name: string) {
    const dataset = datasetItems.filter((item) => item.name.includes(name));
    return removeDataSetById(dataset[0].id);
  }

  /**
   * 移除数据集
   * @param id 数据集id
   * @returns boolean
   */
  const removeDataSetById = async (
    id: string,
    options?: { showMessage?: boolean },
  ) => {
    const { showMessage = true } = options ?? {};
    const dataSetItem = datasetItems.find((item) => item.id === id);
    if (dataSetItem) {
      setDatasetItems((old) => old.filter((item) => item !== dataSetItem));
      let num = 0;
      await Promise.all(
        dataSetItem.layers.map(async (layer) => {
          if (await removeLayer(layer.id, { showMessage: false })) num += 1;
        }),
      );

      if (showMessage) {
        Toast.destroyAll();
        Toast.create({
          type: "success",
          content: t("Successfully_removed_name", { name: dataSetItem.name }),
        });
        if (num) {
          Toast.create({
            type: "success",
            content: t("Successfully_removed_num", { num }),
          });
        }
      }
      return true;
    }
    Toast.create({
      type: "warning",
      content: t(`dataset_not_exist`),
    });
    return false;
  };

  /**
   * 清除所有数据集
   */
  const removeAllDataSet = async (options?: { showMessage?: boolean }) => {
    const { showMessage = true } = options ?? {};
    Toast.destroyAll();
    if (datasetItems.length === 0) {
      if (showMessage) {
        Toast.create({
          type: "warning",
          content: t(`no_layers`),
        });
      }
      return;
    }
    const temp: API.DataSet[] = [];
    let i = 0;
    await Promise.all(
      datasetItems.map((item) => {
        if (!removeDataSetById(item.id)) {
          temp.push(item);
        } else {
          i += 1;
        }
      }),
    );

    setDatasetItems(temp);
    if (showMessage) {
      Toast.create({
        type: "success",
        content: t("Successfully_removed_num", { num: i }),
      });
      if (temp.length > 0) {
        Toast.create({
          type: "warning",
          content: t("Failed_remove_num", { num: temp.length }),
        });
      }
    }
  };

  /**
   * 重置全局变量
   */
  const resetDatasetState = () => {
    setDatasetItems([]);
  };

  return {
    dataSet: datasetItems,
    removeDataSetByName,
    getDatasetById,
    addDataSet,
    removeDataSetById,
    removeAllDataSet,
    resetDatasetState,
  };
};

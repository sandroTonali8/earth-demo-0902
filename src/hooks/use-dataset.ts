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
          content: t("dataset_exists"),
        });
      }
      return false;
    }

    const layers: any[] = await Promise.all(dataset.layers.map(preHandleLayer));
    const newLayers = layers
      .filter((item) => Boolean(item))
      .sort((a, b) => (b.geologicAge ?? 0) - (a.geologicAge ?? 0));
    if (newLayers.length) {
      const item = {
        ...dataset,
        layers: newLayers,
      };
      setDatasetItems((old) => [...old, item]);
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
  const removeDataSetById = async (id: string) => {
    const dataSetItem = datasetItems.find((item) => item.id === id);
    if (dataSetItem) {
      setDatasetItems((old) => old.filter((item) => item !== dataSetItem));
      let num = 0;
      await Promise.all(
        dataSetItem.layers.map(async (layer) => {
          if (await removeLayer(layer.id, { showMessage: false })) num += 1;
        }),
      );

      Toast.destroyAll();
      Toast.create({
        type: "success",
        content: `${
          t("removal") + " " + dataSetItem.name + " " + t("successfully")
        }`,
      });
      if (num) {
        Toast.create({
          type: "success",
          content:
            t("successfully") +
            " " +
            t("removed") +
            `  ${num}  ` +
            t("associate_layers"),
        });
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
  const removeAllDataSet = () => {
    Toast.destroyAll();
    if (datasetItems.length === 0) {
      Toast.create({
        type: "warning",
        content: t(`no_layers`),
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

    setDatasetItems(temp);
    Toast.create({
      type: "success",
      content:
        t("successfully") + t("removed") + `  ${i}  ` + t("associate_layers"),
    });
    if (temp.length > 0) {
      Toast.create({
        type: "warning",
        content: `Failed to remove ${temp.length} associated layers`,
      });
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

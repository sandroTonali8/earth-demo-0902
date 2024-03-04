import {
  IconChevronDownStroked,
  IconClose,
  IconDeleteStroked,
  IconPlayCircle,
} from "@douyinfe/semi-icons";
import {
  Pagination,
  Spin,
  TabPane,
  Tabs,
  Tooltip,
  Tree,
} from "@douyinfe/semi-ui";
import clsx from "clsx";
import { useAtom } from "jotai";
import { useCallback, useEffect, useMemo, useState } from "react";

import { albumAtom } from "@/globals/album";
import { useDataSet } from "@/hooks/use-dataset";
import { useLayer } from "@/hooks/use-layer";
import useT from "@/hooks/use-t";

import styles from "./index.module.scss";

import type { Layer } from "@/typings/layer";
import type { TreeNodeData } from "@douyinfe/semi-ui/lib/es/tree";

type TreeDataProps = {
  treeData: TreeNodeData[];
  checkedKeys?: string[];
  checkingKeys?: string[];
  onCheck?: (key: string, selected: boolean) => void;
  loading?: boolean;
  className?: string;
};
/**
 * 数据集右侧图层树
 */
export const TreeData = (props: TreeDataProps) => {
  const {
    treeData,
    checkedKeys,
    checkingKeys = [],
    onCheck,
    loading = false,
  } = props;
  const pageSize = 8;

  const [page, setPage] = useState<number>(1);

  const dataList = useMemo(() => {
    const start = (page - 1) * pageSize;
    return treeData.slice(start, start + pageSize).map((item) => {
      if (checkingKeys.includes(item.key)) {
        item.checkable = false;
        item.icon = <Spin />;
      } else {
        item.checkable = true;
        item.icon = undefined;
      }
      return item;
    });
  }, [page, checkingKeys, checkedKeys]);

  useEffect(() => {
    setPage(1);
  }, [treeData.length]);

  return (
    <Spin spinning={loading}>
      <div className={styles.dataSetContent}>
        <Tree
          className={styles.treeContent}
          multiple
          value={checkedKeys?.filter((item) =>
            dataList.find((data) => data.key === item),
          )}
          onSelect={onCheck}
          treeData={dataList}
        />
        <Pagination
          currentPage={page}
          pageSize={pageSize}
          className={styles.pagination}
          size="small"
          total={treeData.length}
          showSizeChanger={false}
          onChange={setPage}
          hideOnSinglePage
        />
      </div>
    </Spin>
  );
};

/**
 * 数据集管理面板
 */
type DataSetManageProps = {
  hideLayerPlayer?: boolean;
  disableRemove?: boolean;
  hideFilters?: boolean;
  loading?: boolean;
  className?: string;
};

const DataSetManage = (props: DataSetManageProps) => {
  const { hideLayerPlayer, disableRemove, loading, className } = props;

  const { dataSet, removeDataSetById } = useDataSet();
  const { allLayers, addLayer, removeLayer, removeLayerByIds } = useLayer();
  const [checkingKeys, setCheckingKeys] = useState<string[]>([]);
  const [activeDataSetKey, setActiveDataSetKey] = useState("");
  const [, setAlbum] = useAtom(albumAtom);
  const [showRender, setShowRender] = useState(true);

  const t = useT("dataSetManage");

  const findDataSetLayersById = (id: string) => {
    return dataSet.find((item) => item.id === id)?.layers ?? [];
  };

  const checkedKeys = useCallback(
    (layers: Layer.Layer[] | undefined) => {
      const keys: string[] = [];
      if (!layers) return keys;
      allLayers.map((layer) => {
        if (layers.find((item) => item.id === layer.id)) {
          keys.push(layer.id);
        }
      });
      return keys;
    },
    [allLayers],
  );

  const startVideo = (dataSetId: string) => {
    const dataSetLayers = findDataSetLayersById(dataSetId);
    const loadedKeys = checkedKeys(dataSetLayers);
    removeLayerByIds(loadedKeys, { showMessage: false });
    setAlbum({
      id: dataSetId,
      layers: dataSetLayers,
    });
  };

  const DataSetHeader = (datasetItem: API.DataSet) => (
    <div className={styles.dataSetHeader}>
      <div className={styles.title} title={datasetItem.name}>
        {datasetItem.name}
      </div>
      <div className={styles.tool}>
        {!hideLayerPlayer && (
          <IconPlayCircle
            title={t("play_dataset")}
            onClick={() => startVideo(datasetItem.id)}
          />
        )}

        {!disableRemove && (
          <IconClose
            title={t("remove_dataset")}
            onClick={() => removeDataSetById(datasetItem.id)}
          />
        )}
      </div>
    </div>
  );

  useEffect(() => {
    if (dataSet.length) {
      setActiveDataSetKey(dataSet[0].id);
    } else {
      setActiveDataSetKey("");
    }
  }, [dataSet.length]);

  const onCheck = async (dataSetId: string, id: string, checked: boolean) => {
    const checking = checkingKeys.includes(id);
    if (checking) return;
    if (checked) {
      setCheckingKeys((old) => [...old, id]);
      const checkedLayer = dataSet
        .filter((item) => item.id === dataSetId)[0]
        .layers.filter((layer) => layer.id === id)[0];
      await addLayer(checkedLayer, {
        zoom: false,
      });
      setCheckingKeys((old) => old.filter((item) => item !== id));
    } else {
      removeLayer(id, {
        showMessage: true,
      });
      setCheckingKeys((old) => old.filter((item) => item !== id));
    }
  };

  const RightMsg = () => {
    if (!dataSet.length) return null;
    const dataSetLayers = findDataSetLayersById(activeDataSetKey) as any;
    const loadedKeys = checkedKeys(dataSetLayers) as string[];
    if (!dataSetLayers.length) {
      return <div className={styles.rightMsg}>{t("no_layer")}</div>;
    }
    return (
      <div className={styles.rightMsg}>
        {t("layer")} ({t("total", { num: dataSetLayers.length })},&nbsp;
        {t("loaded", { num: loadedKeys.length })})
        <div className={styles.tools}>
          <Tooltip content={t("clear_layers")}>
            <span
              onClick={(e) => {
                e.stopPropagation();
                removeLayerByIds(loadedKeys);
              }}
            >
              <IconDeleteStroked />
            </span>
          </Tooltip>
        </div>
      </div>
    );
  };

  return (
    <div className={clsx(styles.dataSetManage, className)}>
      <div
        className={styles.header}
        style={{
          color: showRender
            ? "var(--semi-color-text-0)"
            : "var(--semi-color-text-2)",
        }}
        onClick={() => setShowRender((oldval) => !oldval)}
      >
        <div className={styles.leftMsg}>
          <Tooltip content={!showRender ? t("expand_panel") : t("fold_panel")}>
            <IconChevronDownStroked
              style={{ cursor: "pointer" }}
              className={
                showRender ? `${styles.activeIcon}` : styles.rotateIcon
              }
            />
          </Tooltip>
          <div className="cursor-pointer">
            {t("dataset")}(
            {dataSet.length
              ? t("loaded", { num: dataSet.length })
              : t("not_added")}
            )
          </div>
        </div>
        <RightMsg />
      </div>
      <div
        className={clsx(styles.legendContainer, {
          [styles.open]: showRender,
        })}
      >
        {loading ? (
          <Spin />
        ) : (
          dataSet.length > 0 && (
            <Tabs
              tabPosition={"left"}
              activeKey={activeDataSetKey}
              onChange={(val) => setActiveDataSetKey(val)}
            >
              {dataSet.map((item) => (
                <TabPane
                  tab={<DataSetHeader {...item} />}
                  itemKey={item.id}
                  key={item.id}
                >
                  <TreeData
                    checkedKeys={checkedKeys(item.layers as any)}
                    checkingKeys={checkingKeys}
                    onCheck={(key, checked) => onCheck(item.id, key, checked)}
                    key={item.id}
                    treeData={item.layers.map((layer) => ({
                      label: (
                        <div
                          className={styles.dataSetTitle}
                          title={layer.layerName}
                          key={layer.id}
                        >
                          <span className={styles.layerName}>
                            {layer.layerName}
                          </span>
                        </div>
                      ),
                      key: layer.id,
                    }))}
                  />
                </TabPane>
              ))}
            </Tabs>
          )
        )}
      </div>
    </div>
  );
};

export default DataSetManage;

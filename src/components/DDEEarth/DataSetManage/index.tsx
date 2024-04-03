import { Pagination, Spin, Tree } from "@douyinfe/semi-ui";
import clsx from "clsx";
import { useEffect, useMemo, useState } from "react";

import { useDataSet } from "@/hooks/use-dataset";

import styles from "./index.module.scss";

import DataSetItem from "./DataSetItem";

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
          hoverShowPageSelect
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
  const { hideLayerPlayer, loading, className } = props;

  const { dataSet } = useDataSet();

  return (
    <div className={clsx(styles.dataSetManage, className)}>
      {loading ? (
        <Spin />
      ) : (
        dataSet.length > 0 &&
        dataSet.map((item) => {
          return (
            <DataSetItem
              key={item.id}
              setItem={item}
              hideLayerPlayer={hideLayerPlayer}
            />
          );
        })
      )}
    </div>
  );
};

export default DataSetManage;

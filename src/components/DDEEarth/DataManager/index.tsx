import { TabPane, Tabs } from "@douyinfe/semi-ui";
import { useMemo } from "react";

import { doubleEarth } from "@/globals/earth";
import { doubleLayerItemsAtom } from "@/globals/layerItems";
import { useDataSet } from "@/hooks/use-dataset";
import { useLayer } from "@/hooks/use-layer";
import useShowDoubleEarth from "@/hooks/use-show-double-earth";
import useT from "@/hooks/use-t";
import { cn } from "@/utils/shadcn";

import styles from "./index.module.scss";

import DataSetManage from "../DataSetManage";
import LayerManage from "../LayerManage";

export default function DataManager() {
  const t = useT("map.menu");
  const { allLayers, moveLayer, removeLayer, updateLayer, renderLayer } =
    useLayer();
  const showDoubleEarth = useShowDoubleEarth();
  const { dataSet } = useDataSet();

  const defaultActiveKey = useMemo(() => {
    return dataSet.length ? "dataSet" : "layers";
  }, [dataSet]);

  return (
    <div className={cn(styles.dataManager, "flex flex-col h-full")}>
      <div className="p-4 text-white">
        {showDoubleEarth ? t("leftLayerManager") : t("layerManager")}
      </div>
      <div className={cn(styles.managerTab, "")}>
        <Tabs defaultActiveKey={defaultActiveKey} type="button">
          <TabPane tab={`${t("dataSet")}(${dataSet.length})`} itemKey="dataSet">
            <DataSetManage />
          </TabPane>
          <TabPane tab={`${t("layers")}(${allLayers.length})`} itemKey="layers">
            <LayerManage
              {...{
                layers: allLayers,
                moveLayer,
                removeLayer,
                updateLayer,
                renderLayer,
              }}
            />
          </TabPane>
        </Tabs>
      </div>
    </div>
  );
}

export function DoubleEarthDataManager() {
  const t = useT("map.menu");
  const { allLayers, moveLayer, removeLayer, updateLayer, renderLayer } =
    useLayer({
      earth: doubleEarth,
      atom: doubleLayerItemsAtom,
    });

  return (
    <div className="flex flex-col h-full overflow-auto">
      <div className="p-4 text-white">{t("rightLayerManger")}</div>
      <LayerManage
        {...{
          layers: allLayers,
          moveLayer,
          removeLayer,
          updateLayer,
          renderLayer,
        }}
      />
    </div>
  );
}

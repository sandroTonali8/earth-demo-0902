import { Radio, RadioGroup, TabPane, Tabs } from "@douyinfe/semi-ui";

import { doubleEarth } from "@/globals/earth";
import { doubleLayerItemsAtom } from "@/globals/layerItems";
import { useDataSet } from "@/hooks/use-dataset";
import { useLayer } from "@/hooks/use-layer";
import useT from "@/hooks/use-t";
import { cn } from "@/utils/shadcn";

import styles from "./index.module.scss";

import DataSetManage from "../DataSetManage";
import LayerManage from "../LayerManage";

export default function DataManager() {
  const t = useT("map.menu");
  const { allLayers, moveLayer, removeLayer, updateLayer, renderLayer } =
    useLayer();
  const { dataSet } = useDataSet();

  return (
    <div
      className={cn(styles.dataManager, "flex flex-col h-full overflow-auto")}
    >
      <div className="p-4 text-white">{t("layerManager")}</div>
      <div className={cn(styles.managerTab, "")}>
        <Tabs type="button">
          <TabPane tab={`DataSet(${dataSet.length})`} itemKey="1">
            <DataSetManage />
          </TabPane>
          <TabPane tab={`Layers(${allLayers.length})`} itemKey="2">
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
  const { allLayers, moveLayer, removeLayer, updateLayer, renderLayer } =
    useLayer({
      earth: doubleEarth,
      atom: doubleLayerItemsAtom,
    });

  return (
    <div className="flex flex-col h-full overflow-auto">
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

import { doubleEarth } from "@/globals/earth";
import { doubleLayerItemsAtom } from "@/globals/layerItems";
import { useDataSet } from "@/hooks/use-dataset";
import { useLayer } from "@/hooks/use-layer";

import DataSetManage from "./DataSetManage";
import LayerManage from "./LayerManage";

export default function DataManager() {
  const { allLayers, moveLayer, removeLayer, updateLayer, renderLayer } =
    useLayer();
  const { dataSet } = useDataSet();

  return (
    <div className="flex flex-col h-full overflow-auto">
      {dataSet.length > 0 && <DataSetManage />}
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

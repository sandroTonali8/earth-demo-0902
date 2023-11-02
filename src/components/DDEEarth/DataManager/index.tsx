import { DataSetHook } from "@/hooks/use-dataset";

import DataSetManage from "../DataSetManage";
import LayerManage from "../LayerManage";

export default function DataManager() {
  const { dataSet } = DataSetHook.useHook();

  return (
    <div>
      {dataSet.length > 0 && <DataSetManage />}
      <LayerManage />
    </div>
  );
}

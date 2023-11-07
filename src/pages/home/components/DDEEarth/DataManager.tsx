import { useDataSet } from "@/hooks/use-dataset";

import DataSetManage from "./DataSetManage";
import LayerManage from "./LayerManage";

export default function DataManager() {
  const { dataSet } = useDataSet();

  return (
    <div className="flex flex-col h-full overflow-auto">
      {dataSet.length > 0 && <DataSetManage />}
      <LayerManage />
    </div>
  );
}

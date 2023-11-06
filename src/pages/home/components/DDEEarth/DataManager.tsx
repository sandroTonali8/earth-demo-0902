import { useDataSet } from "@/hooks/use-dataset";

import DataSetManage from "./DataSetManage";
import LayerManage from "./LayerManage";

export default function DataManager() {
  const { dataSet } = useDataSet();

  return (
    <div>
      {dataSet.length > 0 && <DataSetManage />}
      <LayerManage />
    </div>
  );
}

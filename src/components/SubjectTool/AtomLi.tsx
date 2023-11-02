import { DataSetHook } from "@/hooks/use-dataset";
import { LayerHook } from "@/hooks/use-layer";

import Icons from "../Icons";

const AtomLi = ({
  data,
  type,
}:
  | {
      data: API.Layer;
      type: "dataAtom";
    }
  | {
      data: API.DataSet;
      type: "dataSet";
    }) => {
  const { addLayer } = LayerHook.useHook();
  const { addDataSet } = DataSetHook.useHook();

  const iconClick = () => {
    if (type === "dataAtom") {
      addLayer(data);
    }
    if (type === "dataSet") {
      addDataSet(data);
    }
  };

  return (
    <div className="text-white px-2 w-full rounded-md bg-gray-700 bg-opacity-90 h-[120px] my-1 flex items-center justify-between">
      <div className="flex items-center justify-between h-full">
        <img src="/default.jpg" className="w-[80px] h-[60px] rounded-md" />
        <div className="flex flex-col h-full  py-3 justify-between mx-2">
          <div title={data.layerName} className="text-xs line-clamp-2">
            {data.layerName}
          </div>
          <div className="flex flex-wrap">
            {data.tags
              .split(",")
              .splice(0, 4)
              .map((item: string) => (
                <div
                  title={item}
                  key={item}
                  className="text-xs truncate max-w-[67px] mr-1 mb-1 p-1 text-white/[0.5] rounded-md border border-white border-opacity-10"
                >
                  {item}
                </div>
              ))}
          </div>
        </div>
      </div>
      <div className="h-full flex flex-col justify-end pb-4">
        <Icons.AddBtn className="cursor-pointer" onClick={iconClick} />
      </div>
    </div>
  );
};

export default AtomLi;

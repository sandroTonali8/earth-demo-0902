import { IconCheckboxIndeterminate } from "@douyinfe/semi-icons";
import { useMemo } from "react";

import { LayerHook } from "@/hooks/use-layer";
import { cn } from "@/utils/shadcn";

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
  const { addLayer, allLayers, removeLayer } = LayerHook.useHook();

  const currenntLayer = useMemo(() => {
    return allLayers.find((item) => item.layerName === data.name);
  }, [allLayers, data]);

  const iconClick = () => {
    if (type === "dataAtom") {
      if (currenntLayer) {
        removeLayer(currenntLayer.id);
      } else {
        addLayer(data);
      }
    }
  };

  return (
    <div className="text-white px-2 w-full rounded-md bg-gray-700 bg-opacity-90 h-[120px] my-1 flex items-center justify-between">
      <div className="flex items-center justify-between h-full">
        <img src="/default.jpg" className="w-[80px] h-[60px] rounded-md" />
        <div className="flex flex-col h-full  py-3 justify-between mx-2">
          <div title={data.name} className="text-xs line-clamp-2">
            {data.name}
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
        <div
          className={cn(
            "p-1 rounded-md hover:bg-white/[0.3] cursor-pointer",
            !!currenntLayer && "h-[20px] w-[20px] p-0 rounded-full flex justify-center items-center border border-rose-600",
          )}
          onClick={iconClick}
        >
          {currenntLayer ? (
            <IconCheckboxIndeterminate className="text-rose-600" />
          ) : (
            <Icons.AddBtn />
          )}
        </div>
      </div>
    </div>
  );
};

export default AtomLi;

import { IconTickCircle } from "@douyinfe/semi-icons";
import { Image } from "@douyinfe/semi-ui";
import { useMemo } from "react";

import Icons from "@/components/Icons";
import { useDataSet } from "@/hooks/use-dataset";
import { useLayer } from "@/hooks/use-layer";
import { cn } from "@/utils/shadcn";

import style from "./index.module.scss";

import type { Layer } from "@/typings/layer";

const AtomLi = ({
  data,
  type,
}:
  | {
      data: Layer.Layer;
      type: "dataAtom";
    }
  | {
      data: API.DataSet;
      type: "dataSet";
    }) => {
  const { addLayer, allLayers, removeLayer } = useLayer();

  const { addDataSet, dataSet, removeDataSetById } = useDataSet();

  const isAdded = useMemo(() => {
    return type === "dataAtom"
      ? allLayers.findIndex((item) => item.layerName === data.layerName) > -1
      : dataSet.findIndex((item) => item.name === data.name) > -1;
  }, [allLayers, dataSet, data]);

  const thumbnail = useMemo(() => {
    if (type === "dataAtom") {
      return data.image ? data.image : "/default.jpg";
    }
    if (type === "dataSet") {
      return data.thumbnailUrl ? data.thumbnailUrl : "/default.jpg";
    }
    return "/default.jpg";
  }, [data]);

  const iconClick = () => {
    if (type === "dataAtom") {
      if (!isAdded) {
        addLayer(data);
      } else {
        removeLayer(data?.id);
      }
    }
    if (type === "dataSet") {
      if (!isAdded) {
        addDataSet(data);
      } else {
        removeDataSetById(data.id);
      }
    }
  };

  return (
    <div
      className={cn(
        "text-white px-2 w-full rounded-md bg-gray-700 bg-opacity-90 h-[120px] my-1 flex items-center justify-between",
        style.atomli,
      )}
    >
      <div className="flex items-center justify-between h-full">
        <Image className="min-w-[80px]" src={thumbnail} />
        <div className="flex flex-col h-full  py-3 justify-between mx-2">
          <div
            title={type === "dataAtom" ? data.layerName : data.name}
            className="text-xs line-clamp-2"
          >
            {type === "dataAtom" ? data.layerName : data.name}
          </div>
          <div className="flex flex-wrap">
            {data.tags
              ?.split(",")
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
            isAdded && "h-[26px] w-[26px] flex justify-center items-center ",
          )}
          onClick={iconClick}
        >
          {isAdded ? (
            // <IconCheckboxIndeterminate className="text-rose-600" />
            <IconTickCircle />
          ) : (
            <Icons.AddBtn />
          )}
        </div>
      </div>
    </div>
  );
};

export default AtomLi;

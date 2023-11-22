import useUrlState from "@ahooksjs/use-url-state";
import { IconTickCircle } from "@douyinfe/semi-icons";
import { Image } from "@douyinfe/semi-ui";
import { useMemo } from "react";

import Icons from "@/components/Icons";
import Tooltip from "@/components/Tooltip";
import { useDataSet } from "@/hooks/use-dataset";
import { useDoubleLayer } from "@/hooks/use-double-layer";
import { useLayer } from "@/hooks/use-layer";
import useT from "@/hooks/use-t";
import { getAtomDetail, getDataSetDetail } from "@/services/search";
import { cn } from "@/utils/shadcn";

import style from "./index.module.scss";

import type { Layer } from "@/typings/layer";

const AtomLi = ({
  data,
  type,
}:
  | {
      data: API.DataListLiType;
      type: "dataAtom";
    }
  | {
      data: API.DataListLiType;
      type: "dataSet";
    }) => {
  const t = useT("map.SubjectTool");
  const [queryParams] = useUrlState();

  const { addLayer, allLayers, removeLayer } = useLayer();
  const {
    addLayer: addDoubleLayer,
    allLayers: allDoubleLayers,
    removeLayer: removeDoubleLayer,
  } = useDoubleLayer();

  const { addDataSet, dataSet, removeDataSetById } = useDataSet();

  const showDoubleEarth = useMemo(() => {
    return !(queryParams.double === "false");
  }, [queryParams.double]);

  const isAdded = useMemo(() => {
    return type === "dataAtom"
      ? allLayers.findIndex((item) => item.id === "" + data.id) > -1
      : dataSet.findIndex((item) => item.id === "" + data.id) > -1;
  }, [allLayers, dataSet, data]);

  const isDoubleAdded = useMemo(() => {
    return type === "dataAtom"
      ? allDoubleLayers.findIndex((item) => item.id === "" + data.id) > -1
      : false;
  }, [allDoubleLayers, data]);

  const thumbnail = useMemo(() => {
    // if (type === "dataAtom") {
    //   return data?.image ? data?.image : "/default.jpg";
    // }
    // if (type === "dataSet") {
    //   return data?.thumbnailUrl ? data?.thumbnailUrl : "/default.jpg";
    // }
    return "/default.jpg";
  }, [data]);

  const iconClick = async (ballIndex: "first" | "double") => {
    if (type === "dataAtom") {
      if (ballIndex === "first") {
        if (!isAdded) {
          const atomDetail = await getAtomDetail(data.id);
          const { code, data: detailData } = atomDetail.data;
          if (code === 200) {
            // const url = detailData.eeData.includes(
            //   "http://carto.deep-time.org/user/globallayer_ddeworld",
            // )
            //   ? detailData.eeData.split("http://carto.deep-time.org")[1]
            //   : detailData.eeData;
            const url = detailData.eeData;
            const layerData = {
              id: "" + detailData.id,
              layerName: detailData.title,
              desc: detailData.desc,
              url,
              method: detailData.payload.register.mapProtocol.toLowerCase(),
            };
            addLayer(layerData);
          }
        } else {
          removeLayer("" + data?.id);
        }
      }
      if (ballIndex === "double") {
        if (!isDoubleAdded) {
          const atomDetail = await getAtomDetail(data.id);
          const { code, data: detailData } = atomDetail.data;
          if (code === 200) {
            // const url = detailData.eeData.includes(
            //   "http://carto.deep-time.org/user/globallayer_ddeworld",
            // )
            //   ? detailData.eeData.split("http://carto.deep-time.org")[1]
            //   : detailData.eeData;
            const url = detailData.eeData;
            const layerData = {
              id: "" + detailData.id,
              layerName: detailData.title,
              desc: detailData.desc,
              url,
              method: detailData.payload.register.mapProtocol.toLowerCase(),
            };
            addDoubleLayer(layerData, {
              zoom: false,
            });
          }
        } else {
          removeDoubleLayer("" + data?.id);
        }
      }
    }
    if (type === "dataSet") {
      if (!isAdded) {
        const setDetail = await getDataSetDetail(data.id);
        const { code, data: detailData } = setDetail.data;

        if (code === 200) {
          if (!detailData.childrenTotal) {
            return;
          }
          const ids = detailData.children.map((item) => getAtomDetail(item.id));
          const idsData = await Promise.all(ids).then((resList: any[]) => {
            const setData = {
              id: "" + detailData.id,
              name: detailData.title,
              desc: detailData.desc,
              tags: detailData.tags,
              geologicAge: [],
              layers: resList.map((item, index) => {
                const { data: atomData } = item.data;
                return {
                  id: "" + atomData.id,
                  layerName: atomData.title,
                  desc: atomData.desc,
                  url: atomData.eeData,
                  method: atomData.payload.register.mapProtocol.toLowerCase(),
                };
              }),
              method:
                resList[0].data.data.payload.register.mapProtocol.toLowerCase(),
            };
            addDataSet(setData);
          });
        }
      } else {
        removeDataSetById("" + data.id);
      }
    }
  };

  return (
    <div
      className={cn(
        "text-white px-2 w-full rounded-md bg-[#444F52]/90 flex items-center justify-between cursor-auto transition-colors duration-75 hover:bg-[#444F52]",
        style.atomli,
      )}
    >
      <div className="flex items-center justify-between">
        <Image className="min-w-[80px]" src={thumbnail} />
        <div className="flex flex-col h-full min-h-[6rem] gap-2 py-3 justify-between mx-2">
          <div
            title={type === "dataAtom" ? data.title : data.title}
            className="text-sm line-clamp-3"
          >
            {type === "dataAtom" ? data.title : data.title}
          </div>
          <div className="flex flex-wrap">
            {data.tags?.split(",").length &&
              data.tags?.split(",").every((item) => !!item) &&
              data.tags
                ?.split(",")
                .splice(0, 4)
                .map((item: string) => (
                  <div
                    title={item}
                    key={item}
                    className="text-xs truncate mr-1 mb-1 p-1 text-white/[0.5] rounded-md border border-white border-opacity-10"
                  >
                    {item}
                  </div>
                ))}
          </div>
        </div>
      </div>
      <div className="h-full flex flex-col justify-end pb-3.5">
        <Tooltip
          content={
            showDoubleEarth
              ? isAdded
                ? t("removeFromLeft")
                : t("add2left")
              : isAdded
                ? t("remove")
                : t("add")
          }
        >
          <div
            className={cn(
              "p-1 rounded-md hover:bg-white/[0.3] cursor-pointer",
              isAdded && "h-[26px] w-[26px] flex justify-center items-center ",
            )}
            onClick={() => iconClick("first")}
          >
            {isAdded ? (
              // <IconCheckboxIndeterminate className="text-rose-600" />
              <IconTickCircle />
            ) : (
              <Icons.AddBtn className="w-[24px] h-[24px] font-bold" />
            )}
          </div>
        </Tooltip>

        {showDoubleEarth && type === "dataAtom" && (
          <Tooltip
            content={isDoubleAdded ? t("removeFromRight") : t("add2right")}
          >
            <div
              className={cn(
                "p-1 rounded-md hover:bg-white/[0.3] cursor-pointer",
                isDoubleAdded &&
                  "h-[26px] w-[26px] flex justify-center items-center ",
              )}
              onClick={() => {
                iconClick("double");
              }}
            >
              {isDoubleAdded ? (
                // <IconCheckboxIndeterminate className="text-rose-600" />
                <IconTickCircle />
              ) : (
                <Icons.AddBtn className="w-[24px] h-[24px] font-bold" />
              )}
            </div>
          </Tooltip>
        )}
      </div>
    </div>
  );
};

export default AtomLi;

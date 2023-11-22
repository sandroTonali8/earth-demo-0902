import useUrlState from "@ahooksjs/use-url-state";
import { Image } from "@douyinfe/semi-ui";
import { useAtom } from "jotai";
import { useEffect, useMemo } from "react";

import { currentBaseMap } from "@/globals/currentBaseMap";
import { doubleEarth, earth } from "@/globals/earth";
import { cn } from "@/utils/shadcn";

import type { baseMapType } from "@/globals/currentBaseMap";

const BaseMap = () => {
  const [queryParams, setQueryParams] = useUrlState<Record<string, any>>({});
  const [
    { first, double, firstDefaultPayload, doubleDefaultPayload },
    setCurrentBaseMap,
  ] = useAtom(currentBaseMap);

  const baseList: baseMapType[] = useMemo(() => {
    return [
      {
        name: "Default",
        bgImg: "/defaultBaseMapbg.jpg",
      },
      {
        name: "Tianditu Topographic",
        bgImg: "/TiandituBg.jpg",
        payload: {
          url: "https://t0.tianditu.gov.cn/vec_w/wmts?&tk=3686563411241d67b07f5c771e8fd645",
          method: "wmts",
          layer: "vec",
          style: "",
          tileMatrixSetID: "w",
        },
      },
    ];
  }, []);

  const showDoubleBaseMap = useMemo(() => {
    return !(queryParams.double === "false");
  }, [queryParams.double]);

  useEffect(() => {
    if (earth) {
      if (first.name === "Default") {
        const { layerName, ...mapInfos }: any = firstDefaultPayload;
        earth?.layerManager.changeBaseLayer(mapInfos as any);
      } else {
        earth?.layerManager.changeBaseLayer(first.payload as any);
      }
    }
  }, [first]);

  useEffect(() => {
    if (doubleEarth) {
      if (double.name === "Default") {
        const { layerName, ...mapInfos }: any = doubleDefaultPayload;
        doubleEarth?.layerManager.changeBaseLayer(mapInfos as any);
      } else {
        doubleEarth?.layerManager.changeBaseLayer(double.payload as any);
      }
    }
  }, [double]);

  const mapItemClick = (data: baseMapType) => {
    setCurrentBaseMap({
      first: data,
      double,
      firstDefaultPayload,
      doubleDefaultPayload,
    });
  };
  const dobuleItemClick = (data: baseMapType) => {
    setCurrentBaseMap({
      double: data,
      first,
      firstDefaultPayload,
      doubleDefaultPayload,
    });
  };

  return (
    <div className="py-2">
      <div
        className={cn(
          "flex align-center gap-2 mb-3",
          showDoubleBaseMap ? "flex" : "hidden",
        )}
      >
        <span className="inline-block w-[4px] h-[20px] bg-orange-400" />
        <span className="inline-block font-medium"> Left earth base map</span>
      </div>

      <div className="grid grid-cols-3">
        {baseList.map((item, index) => {
          return (
            <div
              className={cn(
                "w-[100px] cursor-pointer transition-all ",
                first.name === item.name
                  ? "shadow-xl shadow-[rgba(252,76,2,.25)]"
                  : "hover:shadow-lg",
              )}
              key={new Date().getTime() + index.toString()}
              onClick={() => mapItemClick(item)}
              title={
                item.name === "Default"
                  ? firstDefaultPayload?.layerName
                  : item.name
              }
            >
              <img className="w-[100px] h-[80px]" src={item.bgImg} />
              <div className="text-center mt-1 overflow-hidden text-sm break-words line-clamp-3">
                {item.name === "Default"
                  ? firstDefaultPayload?.layerName
                  : item.name}
              </div>
            </div>
          );
        })}
      </div>
      <div className={cn("mt-[28px]", showDoubleBaseMap ? "block" : "hidden")}>
        <div className="flex align-center gap-2 mb-3">
          <span className="inline-block w-[4px] h-[20px] bg-orange-400" />
          <span className="inline-block font-medium"> right earth Basemap</span>
        </div>
        <div className="grid grid-cols-3">
          {baseList.map((item, index) => {
            return (
              <div
                className={cn(
                  "w-[100px] cursor-pointer transition-all ",
                  double.name === item.name
                    ? "shadow-xl shadow-[rgba(252,76,2,.25)]"
                    : "hover:shadow-lg",
                )}
                key={new Date().getTime() + index.toString()}
                onClick={() => dobuleItemClick(item)}
                title={
                  item.name === "Default"
                    ? doubleDefaultPayload?.layerName
                    : item.name
                }
              >
                <img className="w-[100px] h-[80px]" src={item.bgImg} />
                <div className="text-center mt-1 overflow-hidden text-sm break-words line-clamp-3">
                  {item.name === "Default"
                    ? doubleDefaultPayload?.layerName
                    : item.name}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default BaseMap;

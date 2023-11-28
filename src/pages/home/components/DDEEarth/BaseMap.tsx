import { useAtom } from "jotai";
import { type ReactNode, useMemo } from "react";

import {
  type EarthConfig,
  earthConfigAtom,
  rightEarthConfigAtom,
} from "@/globals/config";
import useShowDoubleEarth from "@/hooks/use-show-double-earth";
import useT from "@/hooks/use-t";
import { cn } from "@/utils/shadcn";

import type { Layer } from "@/typings/layer";

export function BaseMapContent({
  title,
  config,
  changeBaseMap,
}: {
  title: ReactNode;
  config: EarthConfig;
  changeBaseMap: (layer: Layer.Layer | null) => void;
}) {
  const t = useT("map.baseMap");

  const List: (
    | Layer.Layer
    | {
        id: string;
        url?: string;
        layerName: string;
        image: string;
      }
  )[] = [
    {
      id: "amap",
      layerName: t("amap"),
      method: "amap",
      url: "https://webrd02.is.autonavi.com/appmaptile?lang=en&size=1&scale=1&style=8&x={x}&y={y}&z={z}",
      image:
        "https://resource.deep-time.org/resource/mapViewPic/baseMap-amap-vector-en.png",
    },
    {
      id: "noMap",
      layerName: t("noMap"),
      image: "./baseMap-none.png",
    },
  ];

  const BaseMapList = useMemo(() => {
    if (config.geoMap) {
      return [
        {
          ...config.geoMap,
          image: "/defaultBaseMapbg.jpg",
        },
        ...List,
      ];
    } else return List;
  }, [config, t]);

  return (
    <div className="mt-2">
      {!!title && <div className="mb-2">{title}</div>}
      <div className="flex gap-4">
        {BaseMapList.map((item) => {
          const active = item.id === config.baseMap?.id;
          return (
            <div
              className={cn(
                "w-1/2 cursor-pointer transition-all rounded box-border p-1 overflow-hidden shadow hover:shadow-lg",
                active && "shadow-lg !shadow-primary/30",
              )}
              key={item.id}
              onClick={() => changeBaseMap(item as Layer.Layer)}
              title={item.layerName}
            >
              <div className="w-full h-24 overflow-hidden shadow-sm">
                {!!item.image && (
                  <img className="object-cover" src={item.image} />
                )}
              </div>
              <div className="text-center mt-1 overflow-hidden text-sm break-words line-clamp-3">
                {item.layerName}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function BaseMap() {
  const t = useT("map.baseMap");
  const showDoubleEarth = useShowDoubleEarth();
  const [earthConfig, setEarthConfig] = useAtom(earthConfigAtom);
  const [rightEarthConfig, setRightEarthConfig] = useAtom(rightEarthConfigAtom);

  return (
    <div>
      <BaseMapContent
        config={earthConfig}
        title={showDoubleEarth ? t("leftBaseMap") : undefined}
        changeBaseMap={(baseMap) => setEarthConfig({ baseMap })}
      />
      {showDoubleEarth && (
        <BaseMapContent
          config={rightEarthConfig}
          title={t("rightBaseMap")}
          changeBaseMap={(baseMap) => setRightEarthConfig({ baseMap })}
        />
      )}
    </div>
  );
}

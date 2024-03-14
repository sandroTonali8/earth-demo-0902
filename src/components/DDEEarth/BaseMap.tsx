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

import Icons from "../Icons";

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
      image: "./amap.webp",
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
          image: "./basemap.webp",
        },
        ...List,
      ];
    } else return List;
  }, [config, t]);

  return (
    <div className="flex justify-center text-white p-3.5 pt-0">
      {!!title && <div className="mb-2">{title}</div>}
      <div className="w-56 gap-4 flex flex-col">
        {BaseMapList.map((item) => {
          const active = item.id === config.baseMap?.id;
          return (
            <div
              className={cn(
                "flex gap-2 relative w-full cursor-pointer bg-[var(--card-background)] border border-[var(--card-background)] rounded-lg p-2 overflow-hidden hover:bg-[#344650CC]",
                active && "border-[#F05A28] border",
              )}
              key={item.id}
              onClick={() => changeBaseMap(item as Layer.Layer)}
              title={item.layerName}
            >
              {active && (
                <Icons.SelectedBaseMap className="absolute top-0 right-0" />
              )}
              <div className="w-20 h-16 overflow-hidden shadow-sm">
                {!!item.image && (
                  <img
                    className="object-cover w-full h-full"
                    src={item.image}
                  />
                )}
              </div>
              <div className="flex-1 mt-1 overflow-hidden text-sm break-words line-clamp-3">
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

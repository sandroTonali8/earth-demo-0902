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
  changeBaseMap: (layer: Layer.Layer) => void;
}) {
  const List: Layer.Layer[] = [
    {
      id: "tms_vec_w",
      url: "https://t0.tianditu.gov.cn/vec_w/wmts?&tk=3686563411241d67b07f5c771e8fd645",
      layerName: "Tianditu Topographic",
      image: "/TiandituBg.jpg",
      method: "wmts",
      layer: "vec",
      style: "",
      tileMatrixSetID: "w",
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
  }, [config]);

  return (
    <div className="mt-2">
      {!!title && <div className="mb-2">{title}</div>}
      <div className="flex gap-4">
        {BaseMapList.map((item) => {
          const active = item.id === config.baseMap?.id;
          return (
            <div
              className={cn(
                "w-24 cursor-pointer transition-all hover:shadow-lg hover:shadow-primary/30",
                active && "shadow-lg shadow-primary/30",
              )}
              key={item.id}
              onClick={() => changeBaseMap(item)}
              title={item.layerName}
            >
              <div className="w-24 h-20">
                {!!item.image && <img src={item.image} />}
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

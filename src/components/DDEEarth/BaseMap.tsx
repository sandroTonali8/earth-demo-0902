import { Slider } from "@douyinfe/semi-ui";
import { Viewer } from "cesium";
import { useAtom } from "jotai";
import { type ReactNode, useMemo } from "react";

import {
  type EarthConfig,
  earthConfigAtom,
  rightEarthConfigAtom,
} from "@/globals/config";
import { reporterAtom } from "@/globals/reporter";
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
    <div className="flex justify-center text-white px-3.5 pb-2.5 pt-0">
      <div className="">
        {!!title && (
          <div className="mb-2 text-[rgba(255,255,255,0.6)] text-[14px]">
            {title}
          </div>
        )}
        <div className="gap-4 flex flex-wrap w-[23rem]">
          {BaseMapList.map((item) => {
            const active = item.id === config.baseMap?.id;
            return (
              <div
                className={cn(
                  "flex flex-col text-center items-center gap-2 relative w-[7rem] h-[8.5rem] cursor-pointer bg-[var(--card-background)] border border-[var(--card-background)] rounded-lg p-2 overflow-hidden hover:bg-[#344650CC]",
                  active && "border-[#F05A28] border",
                )}
                key={item.id}
                onClick={() => changeBaseMap(item as Layer.Layer)}
                title={item.layerName}
              >
                {active && (
                  <Icons.SelectedBaseMap className="absolute top-0 right-0" />
                )}
                <div className="w-20 h-16 overflow-hidden shadow-sm rounded-md">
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
    </div>
  );
}

export function BaseTerrainContent({
  title,
  config,
  changeTerrainExaggeration,
  setTerrain,
}: {
  title: ReactNode;
  config: EarthConfig;
  changeTerrainExaggeration: (val: number) => void;
  setTerrain: (terrain: Layer.Terrain | null) => void;
}) {
  const t = useT("map.baseMap");

  /* 列举静态的地形 */
  /* 尚存问题： */
  const List: (
    | Layer.Terrain
    | {
        id: string;
        type?: string;
        url?: string;
        layerName: string;
        image: string;
      }
  )[] = [
    {
      id: "none",
      layerName: t("noTerrain"),
      image:
        //"https://resource.deep-time.org
        "./resource/mapViewPic/terrain-none.png",
    },
    {
      id: "cesium",
      layerName: t("cesiumTerrain"),
      type: "cesium",
      image:
        //"https://resource.deep-time.org
        "./resource/mapViewPic/terrain-cesium.png",
    },
  ];

  /* 处理动态的古地理地形 */
  const BaseTerrainList = useMemo(() => {
    // 由于目前古高程服务未启动，故强制返回List
    /* if (config.geoTerrain) {
      return [...List, config.geoTerrain];
    } else  */ return List;
  }, [config, t]);

  return (
    <div className="text-white px-3.5 pb-2.5 pt-0">
      <div className="flex gap-2 items-center mb-2">
        {!!title && (
          <div className="mb-2 text-[rgba(255,255,255,0.6)] text-[14px]">
            {title}
          </div>
        )}
        <div className="flex-1">
          <Slider
            tipFormatter={(v) => `${t("terrainExaggeration")}: ${v}`}
            min={0}
            max={50}
            value={config.terrainExaggeration ?? 1}
            onChange={(val) => val && changeTerrainExaggeration(val as number)}
          />
        </div>
      </div>
      <div className="gap-4 flex flex-wrap w-[23rem]">
        {BaseTerrainList.map((item) => {
          const active = item.id === config.terrain?.id;
          return (
            <div
              className={cn(
                "flex flex-col text-center items-center gap-2 relative w-[7rem] h-[8.5rem] cursor-pointer bg-[var(--card-background)] border border-[var(--card-background)] rounded-lg p-2 overflow-hidden hover:bg-[#344650CC]",
                active && "border-[#F05A28] border",
              )}
              key={item.id}
              onClick={() => setTerrain(item as Layer.Terrain)}
              title={item.layerName}
            >
              {active && (
                <Icons.SelectedBaseMap className="absolute top-0 right-0" />
              )}
              <div className="w-20 h-16 overflow-hidden shadow-sm rounded-md">
                {!!item.image && (
                  <img
                    className="object-cover w-full h-full"
                    src={item.image}
                  />
                )}
              </div>
              <div className="w-full flex-1 mt-1 overflow-hidden text-sm break-words line-clamp-3">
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
  const [reporter] = useAtom(reporterAtom);

  return (
    <div className=" max-h-[400px] overflow-y-auto border-t-[1px] border-t-[rgba(255,255,255,0.1)]">
      <div className="px-3.5 py-1 text-16px text-white">{t("baseMap")}</div>
      <BaseMapContent
        config={earthConfig}
        title={showDoubleEarth ? t("leftBaseMap") : undefined}
        changeBaseMap={(baseMap) => {
          setEarthConfig({ baseMap });
          reporter?.sendClkEvent("clk", "EarthExplorer_tools_baseMap", {
            ball: "first",
            baseMap: baseMap,
          });
        }}
      />
      {showDoubleEarth && (
        <BaseMapContent
          config={rightEarthConfig}
          title={t("rightBaseMap")}
          changeBaseMap={(baseMap) => {
            setRightEarthConfig({ baseMap });
            reporter?.sendClkEvent("clk", "EarthExplorer_tools_baseMap", {
              ball: "first",
              baseMap: baseMap,
            });
          }}
        />
      )}
      <div className="px-3.5 pb-1 text-16px text-white">{t("baseTerrain")}</div>
      <BaseTerrainContent
        config={earthConfig}
        title={showDoubleEarth ? t("leftBaseMap") : undefined}
        changeTerrainExaggeration={(val) =>
          setEarthConfig({ terrainExaggeration: val })
        }
        setTerrain={(terrain) => setEarthConfig({ terrain })}
      />
      {showDoubleEarth && (
        <BaseTerrainContent
          config={rightEarthConfig}
          title={t("rightBaseMap")}
          changeTerrainExaggeration={(val) =>
            setRightEarthConfig({ terrainExaggeration: val })
          }
          setTerrain={(terrain) => setRightEarthConfig({ terrain })}
        />
      )}
    </div>
  );
}

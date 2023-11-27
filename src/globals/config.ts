import { atom } from "jotai";

import { doubleEarth, earth as leftEarth } from "./earth";

import type { Layer } from "@/typings/layer";
import type { Earth } from "@/utils/dde-earth";

export interface EarthConfig {
  /** 古地理地图 */
  geoMap?: Layer.Layer;
  baseMap?: Layer.Layer | null;
}

const earthConfig = atom<EarthConfig>({});

function handleConfig(
  oldConfig: EarthConfig,
  newConfig: EarthConfig,
  earth?: Earth,
) {
  if (!oldConfig.baseMap && newConfig.geoMap) {
    newConfig.baseMap = newConfig.geoMap;
  }

  if (
    oldConfig.baseMap?.id === oldConfig.geoMap?.id &&
    newConfig.geoMap &&
    !newConfig.baseMap
  ) {
    newConfig.baseMap = newConfig.geoMap;
  }

  const { baseMap } = newConfig;
  if (baseMap && baseMap?.id !== oldConfig.baseMap?.id) {
    earth?.layerManager.changeBaseLayer(baseMap as any);
  }
  const config = {
    ...oldConfig,
    ...newConfig,
  };

  return config;
}

export const earthConfigAtom = atom(
  (get) => get(earthConfig),
  (get, set, newConfig: EarthConfig) => {
    const oldConfig = get(earthConfig);
    const config = handleConfig(oldConfig, newConfig, leftEarth);
    set(earthConfig, config);
  },
);

const rightEarthConfig = atom<EarthConfig>({});

export const rightEarthConfigAtom = atom(
  (get) => get(rightEarthConfig),
  (get, set, newConfig: EarthConfig) => {
    const oldConfig = get(rightEarthConfig);
    const config = handleConfig(oldConfig, newConfig, doubleEarth);
    set(rightEarthConfig, config);
  },
);

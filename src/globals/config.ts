import { atom } from "jotai";

import { doubleEarth, earth as leftEarth } from "./earth";

import type { Layer } from "@/typings/layer";
import type { Earth } from "@/utils/dde-earth";

export interface EarthConfig {
  /** 古地理地图 */
  geoMap?: Layer.Layer;
  baseMap?: Layer.Layer | null;
  geoTerrain?: Layer.Terrain | null;
  terrain?: Layer.Terrain | null;
  terrainExaggeration?: number;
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

  if (
    oldConfig.terrain?.id === oldConfig.geoTerrain?.id &&
    newConfig.geoTerrain &&
    !newConfig.terrain
  ) {
    newConfig.terrain = newConfig.geoTerrain;
  }

  /* 如果是初始状态，则设置默认为WGS84椭球体 */
  if (!oldConfig.terrain) {
    newConfig.terrain = {
      id: "none",
    };
  }

  const { baseMap, terrain, terrainExaggeration } = newConfig;
  if (baseMap && baseMap?.id !== oldConfig.baseMap?.id) {
    earth?.layerManager.changeBaseLayer(baseMap as any);
  }
  if (terrain && terrain?.id !== oldConfig.terrain?.id) {
    earth?.terrainManager.setTerrain(terrain as any);
  }

  if (earth && terrainExaggeration) {
    earth.viewer.scene.globe.terrainExaggeration = terrainExaggeration;
    earth?.viewer.scene.requestRender();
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

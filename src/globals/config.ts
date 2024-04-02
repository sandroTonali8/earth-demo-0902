import { Resource } from "cesium";
import { atom } from "jotai";

import { doubleEarth, earth as leftEarth } from "./earth";

import type { Layer } from "@/typings/layer";
import type { Earth } from "@/utils/dde-earth";

export interface EarthConfig {
  /** 古地理地图 */
  geoMap?: Layer.Layer;
  baseMap?: Layer.Layer | null;
  terrain?: Layer.Terrain | null;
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

  /* 如果是初始状态，则设置默认为WGS84椭球体 */
  if (!oldConfig.terrain) {
    newConfig.terrain = {
      id: "wgs84",
      layerName: "WGS84 Ellipsoid",
      image: "./default.jpg",
    };
  }

  const { baseMap, terrain } = newConfig;
  if (baseMap && baseMap?.id !== oldConfig.baseMap?.id) {
    earth?.layerManager.changeBaseLayer(baseMap as any);
  }
  if (terrain && terrain?.id !== oldConfig.terrain?.id) {
    earth?.terrainManager.setTerrain(terrain as any);
  }

  if (earth?.viewer) {
    earth.viewer.scene.globe.terrainExaggeration = 30;
  }

  /*  earth?.terrainManager.setTerrain({
    type: "martini",
    url: new Resource({
      url: "https://alpha.deep-time.org/v1.0/api/map/cog/tile/{x}/{y}/{z}",
      queryParameters: {
        index: 1,
        layerName: "Map1_Holocene_0",
        LayerType: "Raster",
        owner: "ADMIN",
        terrainRender: true,
        url: "fuxi://0DDE/paleogeographyDEM/0.tif",
      },
    }),
    requestVertexNormals: true,
  } as any); */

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

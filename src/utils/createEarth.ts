import { AmapLayerLoader } from "./EarthPlugins/plugin-amap-loader";
import { FeatureClick } from "./EarthPlugins/plugin-feature-click";
import { GeoJsonLayerLoader } from "./EarthPlugins/plugin-geojson-loader";
import { Graticule } from "./EarthPlugins/plugin-graticule";
import { MartiniTerrainLoader } from "./EarthPlugins/plugin-martini-terrain-loader";
import { TIFFLayerLoader } from "./EarthPlugins/plugin-tiff-loader";
import {
  LayerLoaders,
  LayerSwitcher,
  Subscriber,
} from "./EarthPlugins/recommend-plugins";
import { Earth } from "./dde-earth/core";

export function createEarth(
  container: string | Element,
  options?: Earth.EarthOptions,
) {
  const earth = new Earth(container, {
    backgroundColor: "#2B2D31",
    defaultViewPort: [116.3, 39.9, 20000000],
    ...options,
  });
  earth.usePlugin(new LayerLoaders());
  earth.usePlugin(new TIFFLayerLoader());
  earth.usePlugin(new GeoJsonLayerLoader());
  earth.usePlugin(new AmapLayerLoader());
  earth.usePlugin(new LayerSwitcher());
  earth.usePlugin(new Subscriber(), {
    pickResult: {
      enable: true,
    },
  });
  earth.usePlugin(new FeatureClick());
  earth.usePlugin(new MartiniTerrainLoader());

  // @ts-ignore
  earth.viewer._cesiumWidget._creditContainer.style.display = "none";
  earth.viewer.postProcessStages.fxaa.enabled = true;

  return earth;
}

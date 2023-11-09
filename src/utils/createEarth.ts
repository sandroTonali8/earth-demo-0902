import {
  GeographicTilingScheme,
  ImageryLayer,
  UrlTemplateImageryProvider,
} from "cesium";

import { Navigation } from "./EarthPlugins/Navigation";
import { GeoJsonLayerLoader } from "./EarthPlugins/plugin-geojson-loader";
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
    baseLayer: new ImageryLayer(
      new UrlTemplateImageryProvider({
        url: "https://deep-time.org/tms/Scotese2018/04326/{z}/{x}/{reverseY}.png",
        tilingScheme: new GeographicTilingScheme(),
        maximumLevel: 3,
      }),
      {},
    ),
    backgroundColor: "#2B2D31",
    ...options,
  });
  earth.usePlugin(new LayerLoaders());
  earth.usePlugin(new TIFFLayerLoader());
  earth.usePlugin(new GeoJsonLayerLoader());
  earth.usePlugin(new LayerSwitcher());
  earth.usePlugin(new Subscriber());

  // @ts-ignore
  earth.viewer._cesiumWidget._creditContainer.style.display = "none";

  return earth;
}

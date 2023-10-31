import { TIFFLayerLoader } from "@dde-earth/plugin-tiff-loader";
import { LayerLoaders } from "@dde-earth/recommend-plugins";
import {
  GeographicTilingScheme,
  ImageryLayer,
  UrlTemplateImageryProvider,
} from "cesium";
import { Earth } from "dde-earth";
import { useEffect } from "react";

import { Navigation } from "@/utils/EarthPlugins/Navigation";

let earth: Earth | undefined;
export default function DDEEarth() {
  useEffect(() => {
    earth = new Earth("earth", {
      baseLayer: new ImageryLayer(
        new UrlTemplateImageryProvider({
          url: "https://deep-time.org/tms/Scotese2018/04326/{z}/{x}/{reverseY}.png",
          tilingScheme: new GeographicTilingScheme(),
          maximumLevel: 3,
        }),
        {},
      ),
      backgroundColor: "#2B2D31",
    });
    earth.usePlugin(new LayerLoaders());
    earth.usePlugin(new TIFFLayerLoader());
    earth.usePlugin(new Navigation());

    earth.addLayer({
      method: "tiff",
      layerName: "tiff",
      url: "http://47.98.238.104/oss/cog/SST/NOAA_NOAA_AVHRR_19940801TO19940831_L3B_GLOBAL_25KM_SST_NOAAV2_.tif",
      renderOptions: {
        single: {
          colorScale: "rainbow",
        },
      },
    });

    return () => {
      earth?.destroy();
      earth = undefined;
    };
  }, []);

  return <div className="w-full h-full" id="earth"></div>;
}

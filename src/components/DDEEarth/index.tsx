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

import "./index.scss";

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

    return () => {
      earth?.destroy();
      earth = undefined;
    };
  }, []);

  return (
    <div className="w-full h-full relative" id="earth">
      <div className="absolute right-5 bottom-28 rounded"></div>
    </div>
  );
}

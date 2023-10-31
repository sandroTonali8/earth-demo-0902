import { TIFFLayerLoader } from "@dde-earth/plugin-tiff-loader";
import { LayerLoaders } from "@dde-earth/recommend-plugins";
import {
  GeographicTilingScheme,
  ImageryLayer,
  UrlTemplateImageryProvider,
} from "cesium";
import { Earth } from "dde-earth";
import { useEffect } from "react";

let earth: Earth | undefined;
export default function DDEEarth() {
  useEffect(() => {
    earth = new Earth("earth", {
      baseLayer: new ImageryLayer(
        new UrlTemplateImageryProvider({
          url: "https://deep-time.org/tms/Scotese2018/04326/{z}/{x}/{reverseY}.png",
          tilingScheme: new GeographicTilingScheme(),
        }),
        {},
      ),
      backgroundColor: "#2B2D31",
    });
    earth.usePlugin(new LayerLoaders());
    earth.usePlugin(new TIFFLayerLoader());
    return () => {
      earth?.destroy();
      earth = undefined;
    };
  }, []);

  return <div className="w-full h-full" id="earth"></div>;
}

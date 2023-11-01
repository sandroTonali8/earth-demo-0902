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

import type { Viewer } from "cesium";

import "./index.scss";

import { atom, useAtom } from "jotai";

import ViewerModeSwitchBtn from "./ViewerModeSwitchBtn";

let earth: Earth | undefined;
const viewerAtom = atom<Viewer | undefined>(undefined);
export default function DDEEarth() {
  const [viewer, setViewer] = useAtom(viewerAtom);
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
    // @ts-ignore
    earth.viewer._cesiumWidget._creditContainer.style.display = "none";
    setViewer(earth.viewer);

    return () => {
      earth?.destroy();
      earth = undefined;
    };
  }, []);

  return (
    <div className="w-full h-full relative" id="earth">
      <div className="absolute right-5 bottom-28 rounded">
        {viewer && (
          <>
            <ViewerModeSwitchBtn viewer={viewer} />
          </>
        )}
      </div>
    </div>
  );
}

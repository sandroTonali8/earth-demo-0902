import {
  GeographicTilingScheme,
  ImageryLayer,
  UrlTemplateImageryProvider,
} from "cesium";
import { Earth } from "dde-earth";
import { useEffect, useMemo } from "react";

import { Navigation } from "@/utils/EarthPlugins/Navigation";

import type { PropsWithChildren } from "react";

import "./styles/index.scss";

import useUrlState from "@ahooksjs/use-url-state";
import { TIFFLayerLoader } from "@dde-earth/plugin-tiff-loader";
import {
  LayerLoaders,
  LayerSwitcher,
  Subscriber,
} from "@dde-earth/recommend-plugins";
import { useAtom } from "jotai";

import { addEarth, removeEarth } from "@/globals/earth";
import { viewerAtom } from "@/globals/viewer";

import LoopBar from "./LoopBar";
import MeasureTool from "./MeasureTool";
import RightToolsAndPanels from "./RightToolsAndPanels";
import SelectionIndicator from "./SelectionIndicator";
import ViewerModeSwitchBtn from "./ViewerModeSwitchBtn";

export default function DDEEarth({ children }: PropsWithChildren<{}>) {
  const [viewer, setViewer] = useAtom(viewerAtom);
  const [queryParams] = useUrlState();
  const NumPos = useMemo(
    () =>
      queryParams.lon && queryParams.lat
        ? [+queryParams.lon, +queryParams.lat]
        : undefined,
    [queryParams],
  );

  useEffect(() => {
    const earth = new Earth("earth", {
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
    earth.usePlugin(new LayerSwitcher());
    earth.usePlugin(new Subscriber());

    addEarth({
      name: "main",
      type: "main",
      obj: earth,
    });

    // @ts-ignore
    earth.viewer._cesiumWidget._creditContainer.style.display = "none";
    setViewer(earth.viewer);

    return () => {
      console.log("destory");
      removeEarth("main");
    };
  }, []);

  return (
    <div className="w-full h-full relative" id="earth">
      <RightToolsAndPanels />
      <div className="absolute right-5 bottom-[110px] z-10">
        {viewer && (
          <div className="right-tools rounded-[20px] bg-component-background flex flex-col gap-2 px-1 py-3 border-[0.5px] border-white/20">
            <ViewerModeSwitchBtn />
            <MeasureTool />
          </div>
        )}
      </div>
      {viewer && <SelectionIndicator pos={NumPos} />}
      <LoopBar />
      {children}
    </div>
  );
}

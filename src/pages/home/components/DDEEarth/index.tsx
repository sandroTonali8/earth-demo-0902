import { useEffect, useMemo } from "react";

import type { PropsWithChildren } from "react";

import "./styles/index.scss";

import useUrlState from "@ahooksjs/use-url-state";
import {
  GeographicTilingScheme,
  ImageryLayer,
  UrlTemplateImageryProvider,
} from "cesium";
import clsx from "clsx";
import { useAtom } from "jotai";

import { addEarth, removeEarth } from "@/globals/earth";
import { viewerAtom } from "@/globals/viewer";
import { Navigator } from "@/utils/EarthPlugins/Navigator";
import { createEarth } from "@/utils/createEarth";

import DoubleEarth from "./DoubleEarth";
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

  const doubleEarth = useMemo(() => {
    return !(queryParams.double === "false");
  }, [queryParams]);

  useEffect(() => {
    const earth = createEarth("mainEarth", {
      baseLayer: new ImageryLayer(
        new UrlTemplateImageryProvider({
          url: "https://deep-time.org/tms/Scotese2018/04326/{z}/{x}/{reverseY}.png",
          tilingScheme: new GeographicTilingScheme(),
          maximumLevel: 3,
        }),
        {},
      ),
    });
    const container = document.getElementById("earth");
    if (container) {
      earth.usePlugin(new Navigator(), {
        zoomControl: {
          container,
        },
        compass: {
          container,
        },
      });
    }

    addEarth({
      name: "mainEarth",
      type: "main",
      obj: earth,
    });

    setViewer(earth.viewer);

    return () => {
      removeEarth("mainEarth");
    };
  }, []);

  return (
    <div className="w-full h-full relative" id="earth">
      <div
        className={clsx(
          "absolute w-full h-full overflow-hidden",
          doubleEarth && "grid grid-cols-2",
        )}
      >
        <div id="mainEarth" className="relative w-full h-full">
          <div className="absolute right-5 bottom-[110px] z-10">
            {viewer && (
              <div className="right-tools rounded-[20px] bg-component-background flex flex-col gap-2 px-1 py-3 border-[0.5px] border-white/20">
                <ViewerModeSwitchBtn />
                <MeasureTool />
              </div>
            )}
            {viewer && <SelectionIndicator pos={NumPos} />}
          </div>
        </div>
        <DoubleEarth
          className={clsx("relative w-full h-full", !doubleEarth && "hidden")}
        ></DoubleEarth>
      </div>
      <RightToolsAndPanels />

      <LoopBar />
      {children}
    </div>
  );
}

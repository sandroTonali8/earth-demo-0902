import {
  GeographicTilingScheme,
  ImageryLayer,
  UrlTemplateImageryProvider,
} from "cesium";
import { useEffect, useMemo } from "react";

import { Navigation } from "@/utils/EarthPlugins/Navigation";
import { Earth } from "@/utils/dde-earth";

import type { PropsWithChildren } from "react";

import "./styles/index.scss";

import useUrlState from "@ahooksjs/use-url-state";
import { useAtom } from "jotai";

import { addEarth, removeEarth } from "@/globals/earth";
import { viewerAtom } from "@/globals/viewer";
import { GeoJsonLayerLoader } from "@/utils/EarthPlugins/plugin-geojson-loader";
import { TIFFLayerLoader } from "@/utils/EarthPlugins/plugin-tiff-loader";
import {
  LayerLoaders,
  LayerSwitcher,
  Subscriber,
} from "@/utils/EarthPlugins/recommend-plugins";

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
    earth.usePlugin(new GeoJsonLayerLoader());
    earth.usePlugin(new Navigation());
    earth.usePlugin(new LayerSwitcher());
    earth.usePlugin(new Subscriber());

    addEarth({
      name: "main",
      type: "main",
      obj: earth,
    });
    /* 
    earth.addLayer({
      method: "geojson",
      url: "https://docs.mapbox.com/mapbox-gl-js/assets/earthquakes.geojson",
      layerName: "geojson",
      renderOptions: {
        type: "point",
        style: {
          type: "single",
          config: {
            "circle-stroke-color": { r: 255, g: 255, b: 255, a: 1 },
            "circle-stroke-width": 1,
            opacity: 1,
            "label-type": "vector",
            color: "green",
            "label-size": 10,
          },
        },
      },
    }); */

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

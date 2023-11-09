import {
  GeographicTilingScheme,
  ImageryLayer,
  SceneModePicker,
  UrlTemplateImageryProvider,
} from "cesium";
import clsx from "clsx";
import { useAtom } from "jotai";
import { useEffect } from "react";

import { addEarth, removeEarth } from "@/globals/earth";
import { viewerAtom } from "@/globals/viewer";
import { useLayer } from "@/hooks/use-layer";
import SyncViewer from "@/utils/EarthPlugins/SyncViewer";
import { createEarth } from "@/utils/createEarth";

export interface DoubleEarthProps {
  className?: string;
}

export default function DoubleEarth({ className }: DoubleEarthProps) {
  const [viewer] = useAtom(viewerAtom);
  const { addLayer } = useLayer();

  useEffect(() => {
    if (!viewer) return;
    const earth = createEarth("doubleEarth", {
      baseLayer: new ImageryLayer(
        new UrlTemplateImageryProvider({
          url: "https://deep-time.org/tms/Scotese2018/5304326/{z}/{x}/{reverseY}.png",
          tilingScheme: new GeographicTilingScheme(),
          maximumLevel: 3,
        }),
        {},
      ),
    });
    const SyncViewerTool = new SyncViewer(viewer, earth.viewer);
    const sceneModePicker = new SceneModePicker(
      "doubleEarthModeSwither",
      earth.viewer.scene,
      0,
    );

    addEarth({
      name: "doubleEarth",
      type: "other",
      obj: earth,
    });

    addLayer(
      {
        id: `paleo_${0}`,
        layerName: `ts-a_${0}`,
        tags: "paleoclimate modeling, Phanerozoic, precipitation",
        desc: " One of 55 snapshot simulations for the past 540 million years, with a 10-million-year interval, which is the global distributions of monthly precipitation, with a nominal 1° horizontal resolution of 0.9375° × 1.25° in latitude and longitude.",
        subjects: ["Paleoclimate"],
        geologicAge: 0,
        method: "tiff",
        url: `/cog/ts-a/ts-a_${0}.tif`,
        renderOptions: {
          single: {
            colorScale: "rainbow",
          },
          alpha: 0.8,
        },
      },
      {
        showMessage: false,
        zoom: false,
      },
    );

    earth.addLayer({
      id: `paleo_${53}`,
      layerName: `ts-a_${53}`,
      method: "tiff",
      url: `/cog/ts-a/ts-a_${53}.tif`,
      renderOptions: {
        single: {
          colorScale: "rainbow",
        },
        alpha: 0.8,
      },
    });

    return () => {
      SyncViewerTool.destroy();
      sceneModePicker.destroy();
      removeEarth("doubleEarth");
    };
  }, [viewer]);

  return (
    <div id="doubleEarth" className={clsx("relative", className)}>
      <div className="absolute right-5 bottom-[110px] z-10">
        <div className="rounded-[20px] bg-component-background px-1 py-3 border-[0.5px] border-white/20">
          <div className="modeSwitchBtn" id="doubleEarthModeSwither" />
        </div>
      </div>
    </div>
  );
}

import {
  GeographicTilingScheme,
  ImageryLayer,
  UrlTemplateImageryProvider,
} from "cesium";
import clsx from "clsx";
import { useAtom } from "jotai";
import { useEffect } from "react";

import { currentBaseMap } from "@/globals/currentBaseMap";
import { addEarth, removeEarth } from "@/globals/earth";
import { doubleViewerAtom, viewerAtom } from "@/globals/viewer";
import { useDoubleLayer } from "@/hooks/use-double-layer";
import { useLayer } from "@/hooks/use-layer";
import {
  GeomorphologyLayers,
  PaleoclimateLayers,
} from "@/services/mock/layers";
import { getAtomDetail } from "@/services/search";
import SyncViewer from "@/utils/EarthPlugins/SyncViewer";
import { Navigator } from "@/utils/EarthPlugins/plugin-navigator";
import { createEarth } from "@/utils/createEarth";

import type { PropsWithChildren } from "react";

export interface DoubleEarthProps {
  className?: string;
}

export default function DoubleEarth({
  className,
  children,
}: PropsWithChildren<DoubleEarthProps>) {
  const [viewer] = useAtom(viewerAtom);
  const [, setDoubleViewer] = useAtom(doubleViewerAtom);
  const { addLayer } = useLayer();
  const { addLayer: addDoubleLayer, resetLayerState } = useDoubleLayer();
  const [
    { first, double, firstDefaultPayload, doubleDefaultPayload },
    setCurrentBaseMap,
  ] = useAtom(currentBaseMap);

  useEffect(() => {
    if (!viewer || viewer.isDestroyed()) return;
    const doubleEarth = createEarth("doubleEarth", {
      defaultViewPort: [116.3, 39.9, 10000000],
    });
    const baseInfo = {
      url: "https://deep-time.org/tms/Scotese2018/5304326/{z}/{x}/{reverseY}.png",
      method: "tms",
      srs: "EPSG: 4326",
      maximumLevel: 3,
    };
    setCurrentBaseMap({
      first,
      double,
      firstDefaultPayload,
      doubleDefaultPayload: {
        ...baseInfo,
        layerName: "Early Cambrian (middle Terreneuvian, 530 Ma)",
      },
    });
    doubleEarth.layerManager.changeBaseLayer(baseInfo as any);
    doubleEarth.usePlugin(new Navigator());
    setDoubleViewer(doubleEarth.viewer);
    const SyncViewerTool = new SyncViewer(viewer, doubleEarth.viewer);

    addEarth({
      name: "doubleEarth",
      type: "double",
      obj: doubleEarth,
    });

    getAtomDetail(401).then((res) => {
      const { code, data: detailData } = res.data;
      if (code === 200) {
        const method = detailData.payload.register.mapProtocol.toLowerCase();
        const layerData = {
          id: "" + detailData.id,
          layerName: detailData.title,
          desc: detailData.desc,
          url: detailData.eeData,
          method,
        };

        addLayer(
          {
            ...layerData,
            renderOptions:
              method === "tiff"
                ? {
                    single: {
                      colorScale: "rainbow",
                    },
                    alpha: 0.5,
                  }
                : {},
          } as any,
          {
            showMessage: false,
            zoom: false,
          },
        );
      }
    });

    getAtomDetail(348).then((res) => {
      const { code, data: detailData } = res.data;
      if (code === 200) {
        const method = detailData.payload.register.mapProtocol.toLowerCase();
        const layerData = {
          id: "" + detailData.id,
          layerName: detailData.title,
          desc: detailData.desc,
          url: detailData.eeData,
          method,
        };
        addDoubleLayer(
          {
            ...layerData,
            renderOptions:
              method === "tiff"
                ? {
                    single: {
                      colorScale: "rainbow",
                    },
                    alpha: 0.5,
                  }
                : {},
          } as any,
          {
            showMessage: false,
            zoom: false,
          },
        );
      }
    });

    return () => {
      SyncViewerTool.destroy();
      resetLayerState();
      removeEarth("doubleEarth");
    };
  }, [viewer]);

  return (
    <div id="doubleEarth" className={clsx("relative", className)}>
      {children}
    </div>
  );
}

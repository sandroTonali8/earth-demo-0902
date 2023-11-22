import { useEffect, useMemo } from "react";

import type { PropsWithChildren } from "react";

import "./styles/index.scss";

import useUrlState from "@ahooksjs/use-url-state";
import {
  Cartesian3,
  GeographicTilingScheme,
  ImageryLayer,
  UrlTemplateImageryProvider,
} from "cesium";
import clsx from "clsx";
import { useAtom } from "jotai";

import { currentBaseMap } from "@/globals/currentBaseMap";
import { addEarth, doubleEarth, earth, removeEarth } from "@/globals/earth";
import { geotimeAtom } from "@/globals/geotime";
import { splitLayersAtom } from "@/globals/splitLayers";
import { doubleViewerAtom, viewerAtom } from "@/globals/viewer";
import { useDoubleLayer } from "@/hooks/use-double-layer";
import { useLayer } from "@/hooks/use-layer";
import useT from "@/hooks/use-t";
import { getGeoTimeLayer } from "@/services/geoTime";
import { Navigator } from "@/utils/EarthPlugins/plugin-navigator";
import { createEarth } from "@/utils/createEarth";
import { setViewPort } from "@/utils/map";

import CesiumGraticule from "./CesiumGraticule";
import DoubleEarth from "./DoubleEarth";
import EarthRotation from "./EarthRotation";
import EntityPickQuery from "./EntityPickQuery";
import LayerGetFeaturesInfo from "./LayerGetFeaturesInfo";
import LayerSplit, { LayerCompareBtn } from "./LayerSplit";
import LoopBar from "./LoopBar";
import RightToolsAndPanels from "./RightToolsAndPanels";
import SelectionIndicator from "./SelectionIndicator";
import ViewerModeSwitchBtn from "./ViewerModeSwitchBtn";

export default function DDEEarth({ children }: PropsWithChildren<{}>) {
  const t = useT("map.doubleEarth");
  const [viewer, setViewer] = useAtom(viewerAtom);
  const [doubleViewer] = useAtom(doubleViewerAtom);
  const [geotime] = useAtom(geotimeAtom);
  const { allLayers, resetLayerState } = useLayer();
  const { allLayers: allDoubleLayers } = useDoubleLayer();
  const [queryParams] = useUrlState();
  const [splitLayers] = useAtom(splitLayersAtom);
  const [
    { first, double, firstDefaultPayload, doubleDefaultPayload },
    setCurrentBaseMap,
  ] = useAtom(currentBaseMap);

  const showDoubleEarth = useMemo(() => {
    return !(queryParams.double === "false");
  }, [queryParams.double]);

  useEffect(() => {
    const earth = createEarth("mainEarth");
    earth.usePlugin(new Navigator());

    addEarth({
      name: "mainEarth",
      type: "main",
      obj: earth,
    });

    setViewer(earth.viewer);

    return () => {
      resetLayerState();
      removeEarth("mainEarth");
    };
  }, []);

  useEffect(() => {
    const navigator = earth?.getPlugin<Navigator>(Navigator);
    if (navigator) {
      if (showDoubleEarth) {
        navigator.enable = false;
      } else {
        navigator.enable = true;
      }
    }

    if (earth && doubleEarth) {
      if (showDoubleEarth) {
        setViewPort(earth?.viewer, [116.3, 39.9, 10000000]);
        setViewPort(doubleEarth?.viewer, [116.3, 39.9, 10000000]);
      } else {
        setViewPort(earth?.viewer, [116.3, 39.9, 20000000]);
        setViewPort(doubleEarth?.viewer, [116.3, 39.9, 20000000]);
      }
    }
  }, [showDoubleEarth, doubleViewer]);

  useEffect(() => {
    const geoLayer = getGeoTimeLayer(geotime);
    if (earth && first.name === "Default") {
      setCurrentBaseMap({
        first,
        double,
        firstDefaultPayload: {
          layerName: geoLayer.layerName,
          url: geoLayer.url,
          method: "tms",
          srs: "EPSG: 4326",
          maximumLevel: 3,
        },
        doubleDefaultPayload,
      });
      earth.layerManager.changeBaseLayer({
        url: geoLayer.url,
        method: "tms",
        srs: "EPSG: 4326",
        maximumLevel: 3,
      });
      earth.layerManager.baseLayer = new ImageryLayer(
        new UrlTemplateImageryProvider({
          url: geoLayer.url,
          tilingScheme: new GeographicTilingScheme(),
          maximumLevel: 3,
        }),
        {},
      );
    }
  }, [geotime]);

  const PaleoLayers = useMemo(() => {
    if (!allDoubleLayers[0]) return [];
    return allLayers.filter(
      (item) =>
        item.layer.subjects?.[0] === allDoubleLayers[0]?.layer.subjects?.[0],
    );
  }, [allLayers, allDoubleLayers]);

  return (
    <div className="w-full h-full relative" id="earth">
      <div
        className={clsx(
          "absolute w-full h-full overflow-hidden",
          showDoubleEarth && "grid grid-cols-2",
        )}
      >
        <div id="mainEarth" className="relative w-full h-full">
          <div className="absolute right-5 bottom-[110px] z-10"></div>
          {viewer && <SelectionIndicator viewer={viewer} earth={earth} />}
          {viewer && (
            <LayerGetFeaturesInfo viewer={viewer} layers={allLayers} />
          )}
          {viewer && <EntityPickQuery />}
          {viewer && <CesiumGraticule earth={earth} />}
          {showDoubleEarth && PaleoLayers.length > 0 && (
            <div className="absolute right-2 bottom-10 text-white z-10 bg-component-background rounded-lg p-2 shadow max-h-[10rem] overflow-auto">
              {PaleoLayers.map((layer) => {
                return (
                  <div key={layer.id}>
                    <div>{t("age", { age: layer.layer.geologicAge })}</div>
                    <div>{layer.layerName}</div>
                  </div>
                );
              })}
            </div>
          )}
          {splitLayers.length > 0 && <LayerSplit />}
        </div>
        <DoubleEarth
          className={clsx(
            "relative w-full h-full",
            !showDoubleEarth && "hidden",
          )}
        >
          {doubleViewer && (
            <SelectionIndicator viewer={doubleViewer} earth={doubleEarth} />
          )}
          {doubleViewer && <CesiumGraticule earth={doubleEarth} />}
          {doubleViewer && (
            <LayerGetFeaturesInfo
              viewer={doubleViewer}
              layers={allDoubleLayers}
            />
          )}
          {showDoubleEarth && allDoubleLayers.length > 0 && (
            <div className="absolute left-2 bottom-10 text-white z-10 bg-component-background rounded-lg p-2 shadow max-h-[10rem] overflow-auto">
              {allDoubleLayers.map((layer) => {
                return (
                  <div key={layer.id}>
                    <div>{t("age", { age: layer.layer.geologicAge })}</div>
                    <div>{layer.layerName}</div>
                  </div>
                );
              })}
            </div>
          )}
        </DoubleEarth>
      </div>
      <div className="absolute right-5 bottom-[110px] z-10">
        <div className="right-tools rounded-[20px] bg-component-background flex flex-col gap-2 px-1 py-3 border-[0.5px] border-white/20">
          <LayerCompareBtn />
          <EarthRotation />
          <ViewerModeSwitchBtn />
        </div>
      </div>
      <RightToolsAndPanels />
      <LoopBar />
      {children}
    </div>
  );
}

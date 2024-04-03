import { useEffect, useState } from "react";

import { cn } from "@/utils/shadcn";

import type { PropsWithChildren } from "react";

import "./styles/index.scss";

import useUrlState from "@ahooksjs/use-url-state";
import { IconSpin } from "@douyinfe/semi-icons";
import { Spin, Toast } from "@douyinfe/semi-ui";
import clsx from "clsx";
import { useAtom } from "jotai";

import { eventEmitter } from "@/event";
import { earthConfigAtom, rightEarthConfigAtom } from "@/globals/config";
import { addEarth, doubleEarth, earth, removeEarth } from "@/globals/earth";
import { geotimeAtom } from "@/globals/geotime";
import { doubleLayerItemsAtom } from "@/globals/layerItems";
import { splitLayersAtom } from "@/globals/splitLayers";
import { doubleViewerAtom, viewerAtom } from "@/globals/viewer";
import { useDataSet } from "@/hooks/use-dataset";
import { useLayer } from "@/hooks/use-layer";
import { useProject } from "@/hooks/use-project";
import useShowDoubleEarth from "@/hooks/use-show-double-earth";
import useT from "@/hooks/use-t";
import { getGeoTimeLayer } from "@/services/geoTime";
import { getProject } from "@/services/project";
import { getTerrainLayer } from "@/services/terrain";
import { Navigator } from "@/utils/EarthPlugins/plugin-navigator";
import { getUrlShowData } from "@/utils/chore";
import { createEarth } from "@/utils/createEarth";
import { safeJSONParse } from "@/utils/json";
import { setViewPort } from "@/utils/map";
import { preHandleUrlAtom } from "@/utils/preHandleLayer";

import CesiumGraticule from "./CesiumGraticule";
import DoubleEarth from "./DoubleEarth";
import EarthRotation from "./EarthRotation";
import EntityPickQuery from "./EntityPickQuery";
import LayerGetFeaturesInfo from "./LayerGetFeaturesInfo";
import LayerSplit, { LayerCompareBtn } from "./LayerSplit";
import LoopBar from "./LoopBar";
import SelectionIndicator from "./SelectionIndicator";
import ViewerModeSwitchBtn from "./ViewerModeSwitchBtn";

import type { Layer } from "@/typings/layer";

export default function DDEEarth({ children }: PropsWithChildren<{}>) {
  const [viewer, setViewer] = useAtom(viewerAtom);
  const [doubleViewer] = useAtom(doubleViewerAtom);
  const [geotime] = useAtom(geotimeAtom);
  const { addLayer, allLayers, resetLayerState } = useLayer();
  const { addDataSet } = useDataSet();
  const { allLayers: allDoubleLayers } = useLayer({
    earth: doubleEarth,
    atom: doubleLayerItemsAtom,
  });
  const [splitLayers] = useAtom(splitLayersAtom);
  const [earthConfig, setEarthConfig] = useAtom(earthConfigAtom);
  const [, setDoubleEarthConfig] = useAtom(rightEarthConfigAtom);
  const [openRightPanel, setRightPanel] = useState<boolean>(false);
  const [queryParams] = useUrlState();
  const { setProject, loadingId, project } = useProject();
  const t = useT();

  const showDoubleEarth = useShowDoubleEarth();

  useEffect(() => {
    eventEmitter.on("open_RightPanel", () => {
      setRightPanel(true);
    });
    eventEmitter.on("close_RightPanel", () => {
      setRightPanel(false);
    });
    const earth = createEarth("mainEarth");
    earth.usePlugin(new Navigator());

    addEarth({
      name: "mainEarth",
      type: "main",
      obj: earth,
    });

    earth.layerManager.changeBaseLayer(earthConfig.baseMap as any);

    setViewer(earth.viewer);

    return () => {
      resetLayerState();
      removeEarth("mainEarth");
      eventEmitter.off("open_RightPanel");
      eventEmitter.off("close_RightPanel");
    };
  }, []);

  useEffect(() => {
    if (!viewer || viewer.isDestroyed()) return;

    const urlShowData = getUrlShowData();
    if (urlShowData) {
      preHandleUrlAtom(urlShowData).then((res) => {
        if (urlShowData.type === "dataSet") {
          addDataSet(res as API.DataSet);
        } else {
          addLayer(res as Layer.Layer);
        }
      });
    }
  }, [viewer]);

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
    if (!geotime) return;

    const geoLayer = getGeoTimeLayer(geotime);
    setEarthConfig({ geoMap: geoLayer });
    setDoubleEarthConfig({ geoMap: geoLayer });
    getTerrainLayer(geotime).then((geoTerrain) => {
      setEarthConfig({ geoTerrain });
      setDoubleEarthConfig({ geoTerrain });
    });
  }, [geotime]);

  useEffect(() => {
    const id = queryParams.projectId;

    if (!viewer || project?.id === id || loadingId !== undefined) return;

    setProject(id);
  }, [viewer, queryParams.projectId]);

  return (
    <div className="w-full h-full relative" id="earth">
      <div
        className={clsx(
          "absolute w-full h-full overflow-hidden",
          showDoubleEarth && "grid grid-cols-2",
          openRightPanel ? "onRightPanel" : "",
        )}
      >
        <div id="mainEarth" className="relative w-full h-full z-0">
          <div className="absolute right-5 bottom-[110px] z-10"></div>
          {viewer && <SelectionIndicator viewer={viewer} earth={earth} />}
          {viewer && (
            <LayerGetFeaturesInfo viewer={viewer} layers={allLayers} />
          )}
          {viewer && <EntityPickQuery />}
          {viewer && <CesiumGraticule earth={earth} />}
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
        </DoubleEarth>
      </div>
      <div
        className={cn(
          "absolute bottom-[110px] z-10 transition-all duration-75 ease-in-out",
          openRightPanel ? "right-[19.625rem]" : "right-3.5",
        )}
      >
        <div className="right-tools bg-tools-background rounded-lg w-[2.125rem] flex flex-col items-center gap-2 px-1 py-2 ">
          <LayerCompareBtn />
          <EarthRotation />
          <ViewerModeSwitchBtn />
        </div>
      </div>
      <LoopBar />
      {children}
      {loadingId !== undefined && (
        <Toast
          content={
            <div>
              {t("saveData.loading")} <IconSpin spin size="small" />{" "}
            </div>
          }
        />
      )}
    </div>
  );
}

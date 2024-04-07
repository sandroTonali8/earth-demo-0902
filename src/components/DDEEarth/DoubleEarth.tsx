import useUrlState from "@ahooksjs/use-url-state";
import clsx from "clsx";
import { useAtom } from "jotai";
import { useEffect } from "react";

import { rightEarthConfigAtom } from "@/globals/config";
import { addEarth, doubleEarth, getEarth, removeEarth } from "@/globals/earth";
import { geotimeAtom } from "@/globals/geotime";
import { doubleLayerItemsAtom } from "@/globals/layerItems";
import { doubleViewerAtom, viewerAtom } from "@/globals/viewer";
import { useLayer } from "@/hooks/use-layer";
import { useProject } from "@/hooks/use-project";
import { getGeoTimeLayer } from "@/services/geoTime";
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
  const { resetLayerState } = useLayer({
    earth: doubleEarth,
    atom: doubleLayerItemsAtom,
  });
  const [earthConfig] = useAtom(rightEarthConfigAtom);
  const [queryParams] = useUrlState();
  const { setProject, loadingId, project } = useProject();

  useEffect(() => {
    if (!viewer || viewer.isDestroyed()) return;
    const doubleEarth =
      getEarth("doubleEarth") ??
      createEarth("doubleEarth", {
        defaultViewPort: [116.3, 39.9, 10000000],
      });

    doubleEarth.layerManager.changeBaseLayer(earthConfig.baseMap as any);
    doubleEarth.usePlugin(new Navigator());
    setDoubleViewer(doubleEarth.viewer);
    const SyncViewerTool = new SyncViewer(viewer, doubleEarth.viewer);

    addEarth({
      name: "doubleEarth",
      type: "double",
      obj: doubleEarth,
    });

    return () => {
      SyncViewerTool.destroy();
      resetLayerState();
    };
  }, [viewer]);

  useEffect(() => {
    const id = queryParams.projectId;

    if (!doubleEarth || project?.id === id || loadingId !== undefined) return;

    setProject(id);
  }, [doubleEarth, queryParams.projectId]);

  return (
    <div id="doubleEarth" className={clsx("relative", className)}>
      {children}
    </div>
  );
}

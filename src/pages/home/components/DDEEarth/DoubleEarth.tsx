import { SceneModePicker } from "cesium";
import { SyncViewer } from "cesium-extends";
import clsx from "clsx";
import { useAtom } from "jotai";
import { useEffect } from "react";

import { addEarth, removeEarth } from "@/globals/earth";
import { viewerAtom } from "@/globals/viewer";
import { createEarth } from "@/utils/createEarth";

export interface DoubleEarthProps {
  className?: string;
}

export default function DoubleEarth({ className }: DoubleEarthProps) {
  const [viewer] = useAtom(viewerAtom);

  useEffect(() => {
    if (!viewer) return;
    const earth = createEarth("doubleEarth");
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

    return () => {
      SyncViewerTool.destroy();
      sceneModePicker.destroy();
      removeEarth("doubleEarth");
    };
  }, [viewer]);

  return (
    <div id="doubleEarth" className={clsx("relative", className)}>
      <div className="absolute right-5 bottom-[110px] z-10">
        <div className="modeSwitchBtn" id="doubleEarthModeSwither" />
      </div>
    </div>
  );
}

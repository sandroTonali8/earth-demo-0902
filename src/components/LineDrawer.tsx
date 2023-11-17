import { Drawer } from "cesium-extends";
import { useAtom } from "jotai";
import { useEffect, useRef, useState } from "react";

import { viewerAtom } from "@/globals/viewer";
import { CartesiantoLonlat } from "@/utils/map";

interface LineDrawerProps {
  onEnd?: (pos: number[][]) => void;
}
export default function LineDrawer({ onEnd }: LineDrawerProps) {
  const [viewer] = useAtom(viewerAtom);
  const [working, setWorking] = useState(false);
  const DrawTool = useRef<Drawer>();

  useEffect(() => {
    if (!viewer || viewer.isDestroyed()) {
      return;
    }
    DrawTool.current = new Drawer(viewer);

    return () => {
      if (!viewer?.isDestroyed()) {
        DrawTool.current?.destroy();
      }
      DrawTool.current = undefined;
    };
  }, [viewer]);

  useEffect(() => {
    if (working && viewer) {
      DrawTool.current?.start({
        type: "POLYLINE",
        onEnd: (_, positions) => {
          const coors = positions.map((pos) => CartesiantoLonlat(pos, viewer));
          if (!coors || coors.includes(undefined) || coors.length < 2) {
            setWorking(false);
            return;
          } else {
            onEnd?.(coors as number[][]);
            setWorking(false);
          }
        },
      });
    } else {
      DrawTool.current?.reset();
    }
  }, [working]);

  return (
    <div
      onClick={() => {
        setWorking((val) => !val);
      }}
    >
      LineDrawer
    </div>
  );
}

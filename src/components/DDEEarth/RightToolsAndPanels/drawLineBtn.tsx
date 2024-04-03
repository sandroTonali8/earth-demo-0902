import { Drawer } from "cesium-extends";
import { useAtom } from "jotai";
import { useEffect, useMemo, useRef, useState } from "react";

import Icons from "@/components/Icons";
import { viewerAtom } from "@/globals/viewer";
import useT from "@/hooks/use-t";
import { CartesiantoLonlat } from "@/utils/map";
import { cn } from "@/utils/shadcn";

import type { PropsWithChildren } from "react";

export interface DrawLineBtnProps {
  finishDraw?: (coors: number[][]) => void;
  initActive?: boolean;
}

export default function DrawLineBtn({
  finishDraw,
  initActive = false,
}: PropsWithChildren<DrawLineBtnProps>) {
  const t = useT("map.menu");

  const [working, setWorking] = useState(!initActive);
  const DrawTool = useRef<Drawer>();
  const [viewer] = useAtom(viewerAtom);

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
            finishDraw?.((coors as number[][]).map((pos) => [pos[0], pos[1]]));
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
      className={cn(
        "flex justify-center items-center w-full h-10 cursor-pointer text-white hover:text-primary/80 transition-colors",
        working && "text-primary",
      )}
      onClick={() => {
        setWorking((val) => !val);
      }}
    >
      <Icons.DrawLine className={cn("text-lg")} />
      {/* <span className="text-[13px] ml-1.5 font-medium">{t("DrawLine")}</span> */}
    </div>
  );
}

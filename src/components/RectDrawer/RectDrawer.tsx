import { Tag } from "@douyinfe/semi-ui";
import { Drawer } from "cesium-extends";
import { useAtom } from "jotai";
import { useEffect, useRef, useState } from "react";

import { viewerAtom } from "@/globals/viewer";
import useT from "@/hooks/use-t";
import {
  CartesiantoLonlat,
  clearHeighLightGeo,
  generateGeoJson,
  heighLightGeojson,
  zoomToHeighLightItem,
} from "@/utils/map";
import { cn } from "@/utils/shadcn";
import { coors2Boundary } from "@/utils/usefulFunc";

import styles from "./RectDrawer.module.scss";

import Icons from "../Icons";

import type { Viewer } from "cesium";

interface RectDrawerProps {
  boundary?: string | null;
  onChange?: (bound: string | null) => void;
  type?: "RECTANGLE" | "POLYGON";
}
const RectDrawer: React.FC<RectDrawerProps> = (props) => {
  const t = useT("rectDrawer");
  const { boundary, onChange, type = "POLYGON" } = props;

  const [working, setWorking] = useState(false);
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
    if (working) {
      DrawTool.current?.start({
        type,
        onEnd: (_, positions) => {
          const coors = positions.map(
            (pos) => CartesiantoLonlat(pos, viewer as Viewer)?.slice(0, 2),
          );
          if (!coors || coors.includes(undefined) || coors.length < 2) {
            setWorking(false);
            return;
          } else {
            const bound = coors2Boundary(coors as number[][]);
            if (onChange) onChange(bound ? bound : "");
            setWorking(false);
          }
        },
      });
    } else {
      DrawTool.current?.reset();
    }
  }, [working]);

  const HeightLightBoundary = (bound: string) => {
    const geojson = generateGeoJson([bound]);
    clearHeighLightGeo();
    if (geojson) heighLightGeojson([geojson]);
  };

  return (
    <div className={cn("flex items-center gap-1", styles["rect-drawer"])}>
      <div
        className={cn(
          "ml-2 flex px-2 py-1 cursor-pointer rounded-md border bg-[#142428BF] border-gray-200 border-opacity-25 items-center justify-between gap-1 text-white text-sm",
          styles.bbox,
          working && styles.working,
        )}
        onClick={() => {
          setWorking((val) => !val);
        }}
      >
        {!working && <Icons.Draw />}
        {working ? t("drawRect") : boundary ? t("changeRect") : t("addRect")}
      </div>

      {!!boundary && (
        <Tag
          color="white"
          className={cn(
            styles.bbox,
            working ? styles.working : styles.geometry,
          )}
          closable
          onClick={() => zoomToHeighLightItem()}
          onMouseEnter={() => boundary && HeightLightBoundary(boundary)}
          // @ts-ignore
          onMouseLeave={() => clearHeighLightGeo()}
          onClose={() => {
            if (onChange) onChange("");
            clearHeighLightGeo();
          }}
        >
          <span title={t("zoomToRect")}>bbox</span>
        </Tag>
      )}
    </div>
  );
};

export default RectDrawer;

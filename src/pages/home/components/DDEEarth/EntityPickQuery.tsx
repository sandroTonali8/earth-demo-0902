import { IconClose } from "@douyinfe/semi-icons";
import { Popover, Typography } from "@douyinfe/semi-ui";
import {
  type Entity,
  JulianDate,
  type PointPrimitive,
  type PointPrimitiveCollection,
} from "cesium";
import { Popup } from "cesium-extends";
import { useAtom } from "jotai";
import { useEffect, useRef, useState } from "react";

import { earth } from "@/globals/earth";
import { viewerAtom } from "@/globals/viewer";
import { cn } from "@/utils/shadcn";
import { lonLat2DMS } from "@/utils/usefulFunc";

import { JSONCard } from "./JSONCard";

import type { Subscriber } from "@/utils/EarthPlugins/recommend-plugins";

export type MoveResult =
  | {
      primitive?: PointPrimitive;
      collection?: PointPrimitiveCollection;
      id?: Entity;
    }
  | undefined;

export default function EntityPickQuery() {
  const [viewer] = useAtom(viewerAtom);
  const [properties, setProperties] = useState<Record<string, any>>();
  const [position, setPosition] = useState<number[]>();
  const PopupObj = useRef<Popup>();
  const { Text } = Typography;

  useEffect(() => {
    if (!viewer || viewer.isDestroyed() || !earth) return;
    const element = document.getElementById("entityPickResult");

    const onClick = (move: Subscriber.EventArgs, result: MoveResult) => {
      const values = result?.id?.properties?.propertyNames?.length
        ? result?.id?.properties?.getValue(new JulianDate())
        : undefined;
      setProperties(values);
      setPosition(values ? move.lonLat : undefined);
    };

    const onMove = (move: Subscriber.EventArgs, result: MoveResult) => {
      if (!viewer || viewer.isDestroyed()) return;
      if (result) {
        viewer.canvas.style.cursor = "pointer";
      } else {
        viewer.canvas.style.cursor = "default";
      }
    };

    earth?.on("LEFT_CLICK", onClick);
    earth?.on("MOUSE_MOVE", onMove);

    if (element && viewer && !viewer.isDestroyed()) {
      PopupObj.current = new Popup(viewer, {
        position: null,
        element,
      });
    }
    return () => {
      earth?.off("LEFT_CLICK", onClick);
      earth?.off("MOUSE_MOVE", onMove);
      PopupObj.current?.destroy();
      PopupObj.current = undefined;
    };
  }, [viewer]);

  useEffect(() => {
    if (PopupObj.current) PopupObj.current.position = position;
  }, [properties, position]);

  return (
    <div
      className={cn(
        "absolute z-10 min-w-[2rem] min-h-[2rem] p-2 break-words bg-component-background shadow rounded text-white",
        !properties && "hidden",
      )}
      id="entityPickResult"
    >
      <p className="mr-5 mb-2">{`Properties( ${
        position && lonLat2DMS(position)?.join(", ")
      } )`}</p>
      <div className="absolute right-0 top-0">
        <Text
          className="cursor-pointer fill-white"
          icon={<IconClose />}
          onClick={() => {
            if (PopupObj.current) PopupObj.current.position = null;
          }}
          size="small"
        />
      </div>
      <div className="min-w-[12rem] max-w-[25rem] p-1 overflow-auto rounded">
        {properties ? (
          <JSONCard json={properties} theme="dark" />
        ) : (
          "No Properties"
        )}
      </div>
      <div className="pop-arrow">
        <span className="pop-arrow-content" />
      </div>
    </div>
  );
}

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

import { eventEmitter } from "@/event";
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
  const [newLeft, setNewLeft] = useState(0);
  // const [openRightPanel, setRightPanel] = useState<boolean>(false);
  const openRightPanel = useRef(false);

  useEffect(() => {
    eventEmitter.on("open_RightPanel", () => {
      openRightPanel.current = true;
    });
    eventEmitter.on("close_RightPanel", () => {
      openRightPanel.current = false;
    });
    return () => {
      eventEmitter.off("open_RightPanel");
      eventEmitter.off("close_RightPanel");
    };
  }, []);

  useEffect(() => {
    if (!viewer || viewer.isDestroyed() || !earth) return;
    const element = document.getElementById("entityPickResult");

    const onClick = (result: {
      feature: any;
      position?: number[];
      properties: any;
      [key: string]: any;
    }) => {
      const { properties, position } = result;
      setProperties(properties);
      setPosition(position);

      if (openRightPanel.current) {
        setTimeout(() => {
          setTranslate();
        }, 0);
      } else {
        element.style.transform = `translateX(0)`;
        setNewLeft(0);
      }
    };

    const onClickMap = (move: Subscriber.EventArgs, result: MoveResult) => {
      if (!result) {
        setPosition(undefined);
      }
    };

    const onMove = (move: Subscriber.EventArgs, result: MoveResult) => {
      if (!viewer || viewer.isDestroyed()) return;
      if (result) {
        viewer.canvas.style.cursor = "pointer";
      } else {
        viewer.canvas.style.cursor = "default";
      }
    };

    earth?.on("LEFT_CLICK", onClickMap);
    earth?.on("FEATURE_CLICK", onClick);
    earth?.on("MOUSE_MOVE", onMove);

    if (element && viewer && !viewer.isDestroyed()) {
      PopupObj.current = new Popup(viewer, {
        position: null,
        element,
        offset: [0, -5],
      });
    }
    return () => {
      earth?.off("LEFT_CLICK", onClickMap);
      earth?.off("FEATURE_CLICK", onClick);
      earth?.off("MOUSE_MOVE", onMove);
      PopupObj.current?.destroy();
      PopupObj.current = undefined;
    };
  }, [viewer]);

  // 当右侧弹框出现时，将位置进行处理
  const setTranslate = () => {
    const _element = document.getElementById("entityPickResult");
    const screenWidth = document.documentElement.clientWidth;
    const left = Number(_element?.style.left.replace("px", ""));
    const width = Number(_element?.offsetWidth);
    const _num = screenWidth - 354 - (left + width / 2) >= 0 ? 354 : 300;
    const difference = left - (screenWidth - _num - width);
    if (difference > 0) {
      const result = (difference / width) * 100;
      setNewLeft(result);
      _element.style.transform = `translateX(-${(difference / width) * 100}%)`;
    } else {
      _element.style.transform = `translateX(0)`;
      setNewLeft(0);
    }
  };

  useEffect(() => {
    if (PopupObj.current) PopupObj.current.position = position;
  }, [properties, position]);

  return (
    <div
      className={cn(
        "absolute z-20 min-w-[2rem] min-h-[2rem] p-2 break-words bg-component-background shadow rounded text-white",
        !properties && "hidden",
      )}
      id="entityPickResult"
    >
      <p className="mr-5 mb-2">{`Properties( ${
        position && lonLat2DMS(position)?.join(", ")
      } )`}</p>
      <div className="absolute right-0 top-0">
        <Text
          className="cursor-pointer"
          icon={
            <IconClose className="text-white/80 hover:text-white transition-all" />
          }
          onClick={() => {
            if (PopupObj.current) PopupObj.current.position = null;
          }}
          size="small"
        />
      </div>
      <div className="min-w-[12rem] max-w-[25rem] max-h-[20rem] p-1 overflow-auto rounded">
        {properties ? <JSONCard json={properties} /> : "No Properties"}
      </div>
      <div
        className="absolute -bottom-[5px] left-1/2 -translate-x-1/2"
        style={{ left: `${50 + newLeft > 98 ? 98 : 50 + newLeft}%` }}
      >
        <svg
          className="fill-component-background"
          width="10"
          height="5"
          viewBox="0 0 30 10"
          preserveAspectRatio="none"
        >
          <polygon points="0,0 30,0 15,10"></polygon>
        </svg>
      </div>
    </div>
  );
}

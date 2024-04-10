import useUrlState from "@ahooksjs/use-url-state";
import clsx from "clsx";
import { useEffect, useMemo, useState } from "react";

import { cn } from "@/utils/shadcn";

import Icons from "./Icons";

import type { PropsWithChildren } from "react";

export interface ScalablePanelProps {
  position: "right" | "left" | "top" | "bottom";
  defaultOpen?: boolean;
  hideBtn?: boolean;
  showClose?: boolean;
  className?: string;
  expandedStyle?: React.CSSProperties;
  unExpandedStyle?: React.CSSProperties;
  needControlType?: string;
  changeExpanded?: (data: boolean | undefined) => void;
  onClosePanel?: () => void;
  controlSwitch?: string; // "on" | "hode" | "off"
}

const NEDDCONTROLARR = ["subjectTool"];

export default function ScalablePanel({
  children,
  position,
  defaultOpen = true,
  className,
  hideBtn = false,
  showClose = false,
  expandedStyle,
  unExpandedStyle,
  needControlType,
  onClosePanel,
  changeExpanded,
  controlSwitch,
}: PropsWithChildren<ScalablePanelProps>) {
  const [isExpanded, setIsExpanded] = useState(defaultOpen);
  const [queryParams] = useUrlState<Record<string, any>>({});

  useEffect(() => {
    if (
      queryParams["deepTimeGeo"] &&
      NEDDCONTROLARR.findIndex((item) => item === needControlType) > -1
    ) {
      setIsExpanded(false);
    } else {
      switch (controlSwitch) {
        case "on":
          setIsExpanded(true);
          break;
        case "off":
          setIsExpanded(false);
          break;
      }
    }
  }, [queryParams["deepTimeGeo"], controlSwitch]);

  const togglePanel = () => {
    setIsExpanded(!isExpanded);
    changeExpanded?.(!isExpanded);
  };

  const closePanel = () => {
    togglePanel();
    onClosePanel?.();
  };

  const getPanelPositionClasses = () => {
    switch (position) {
      case "left":
        return "w-6 h-10 -right-6 top-1/2 -translate-y-5 rounded-r";
      case "right":
        return "w-6 h-10 -left-6 top-1/2 -translate-y-5 rounded-l";
      case "bottom":
        return "w-10 h-6 -top-6 left-1/2 -translate-x-5 rounded-t";
      case "top":
        return "w-10 h-6 -bottom-6 left-1/2 -translate-x-5 rounded-b";
      default:
        return "";
    }
  };

  const rotate = {
    left: 0,
    right: 180,
    top: 90,
    bottom: 90,
  };

  const deg = useMemo(() => {
    return (rotate[position] + (isExpanded ? 180 : 0)) % 360;
  }, [isExpanded, position]);

  return (
    <div
      className={clsx(
        `relative transition-all duration-75 ease-in-out inline-block z-[1]`,
        className,
      )}
      style={isExpanded ? expandedStyle : unExpandedStyle}
    >
      {hideBtn ? (
        ""
      ) : (
        <button
          className={`absolute ${getPanelPositionClasses()} z-10 bg-slate-800/80 flex items-center justify-center hover:bg-primary/80 transition-all`}
          onClick={togglePanel}
        >
          <div
            className={`text-white transition-all`}
            style={{
              transform: `rotate(${deg}deg)`,
            }}
          >
            <Icons.Expand />
          </div>
        </button>
      )}
      {showClose ? (
        <Icons.Close
          className="text-xs text-white/70 absolute top-3 right-3 cursor-pointer hover:text-primary font-semibold z-10"
          onClick={closePanel}
        />
      ) : (
        ""
      )}
      {children}
    </div>
  );
}

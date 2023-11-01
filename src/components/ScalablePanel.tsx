import clsx from "clsx";
import { useMemo, useState } from "react";

import Icons from "./Icons";

import type { PropsWithChildren } from "react";

export interface ScalablePanelProps {
  position: "right" | "left" | "top" | "bottom";
  defaultOpen?: boolean;
  className?: string;
  expandedStyle?: React.CSSProperties;
  unExpandedStyle?: React.CSSProperties;
}

export default function ScalablePanel({
  children,
  position,
  defaultOpen = true,
  className,
  expandedStyle,
  unExpandedStyle,
}: PropsWithChildren<ScalablePanelProps>) {
  const [isExpanded, setIsExpanded] = useState(defaultOpen);

  const togglePanel = () => {
    setIsExpanded(!isExpanded);
  };

  const getPanelPositionClasses = () => {
    switch (position) {
      case "right":
        return "w-6 h-10 -right-6 top-1/2 -translate-y-5 rounded-r";
      case "left":
        return "w-6 h-10 -left-6 top-1/2 -translate-y-5  rounded-l";
      case "top":
        return "w-10 h-6 -top-6 left-1/2 -translate-x-5 rounded-t";
      case "bottom":
        return "w-10 h-6 -bottom-6 left-1/2 -translate-x-5 rounded-b";
      default:
        return "";
    }
  };

  const rotate = {
    left: 180,
    right: 0,
    top: 270,
    bottom: 90,
  };

  const deg = useMemo(() => {
    return (rotate[position] + (isExpanded ? 180 : 0)) % 360;
  }, [isExpanded, position]);

  return (
    <div
      className={clsx(
        `relative transition-all duration-75 ease-in-out inline-block z-10`,
        className,
      )}
      style={isExpanded ? expandedStyle : unExpandedStyle}
    >
      <button
        className={`absolute ${getPanelPositionClasses()} z-10 bg-slate-800/80 flex items-center justify-center`}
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
      {children}
    </div>
  );
}

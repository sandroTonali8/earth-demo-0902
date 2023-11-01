import { useState } from "react";

import { cn } from "@/utils/shadcn";

import type { PropsWithChildren } from "react";

export interface ScalablePanelProps {
  position: "right" | "left" | "top" | "bottom";
}

export default function ScalablePanel({
  children,
  position,
}: PropsWithChildren<ScalablePanelProps>) {
  const [isExpanded, setIsExpanded] = useState(true);

  const togglePanel = () => {
    setIsExpanded(!isExpanded);
  };

  const getPanelPositionClasses = () => {
    switch (position) {
      case "right":
        return "w-6 h-8 -right-6 top-1/2 -translate-y-4 rounded-r";
      case "left":
        return "w-6 h-8 -left-6 top-1/2 -translate-y-4  rounded-l";
      case "top":
        return "w-8 h-6 -top-6 left-1/2 -translate-x-4 rounded-t";
      case "bottom":
        return "w-8 h-6 -bottom-6 left-1/2 -translate-x-4 rounded-b";
      default:
        return "";
    }
  };

  if (position === "left") {
    return (
      <div className="fixed flex left-2 top-6">
        <div
          className={cn(
            "rounded-md border border-gray-200 border-opacity-25 overflow-hidden transition-width duration-300",
            isExpanded ? "w-[220px]" : "w-0",
          )}
        >
          {children}
        </div>
        <button className={`absolute top-1/2 -right-6 w-8 h-6 bg-white`} onClick={togglePanel}>
          btn
        </button>
      </div>
    );
  }

  return (
    <div className="relative">
      <button
        className={`w-8 h-6 absolute ${getPanelPositionClasses()} bg-white`}
        onClick={togglePanel}
      />
      <div
        className={cn("transition-height", isExpanded ? "h-[200px]" : "h-0")}
      >
        {children}
      </div>
    </div>
  );
}

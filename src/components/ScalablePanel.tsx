import { useState } from "react";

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

  return (
    <div className="relative">
      <button
        className={`w-8 h-6 absolute ${getPanelPositionClasses()} bg-slate-800/80`}
        onClick={togglePanel}
      />
      <div className={`h-[${isExpanded ? "200px" : "0"}] transition-height`}>
        {children}
      </div>
    </div>
  );
}

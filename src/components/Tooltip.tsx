import {
  Tooltip as RadixTooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "./ui/tooltip";

import type { PropsWithChildren, ReactNode } from "react";

export interface TooltipProps {
  content: ReactNode;
  position?: "top" | "bottom" | "left" | "right";
}

export default function Tooltip({
  content,
  children,
  position,
}: PropsWithChildren<TooltipProps>) {
  return (
    <TooltipProvider
      delayDuration={50}
      skipDelayDuration={0}
      disableHoverableContent
    >
      <RadixTooltip>
        <TooltipTrigger asChild>{children}</TooltipTrigger>
        <TooltipContent
          className="bg-[#142428] text-white border-none z-[9999]"
          side={position}
        >
          {content}
        </TooltipContent>
      </RadixTooltip>
    </TooltipProvider>
  );
}

import {
  Tooltip as RadixTooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "./ui/tooltip";

import type { PropsWithChildren, ReactNode } from "react";

export interface TooltipProps {
  content: ReactNode;
}

export default function Tooltip({
  content,
  children,
}: PropsWithChildren<TooltipProps>) {
  return (
    <TooltipProvider
      delayDuration={50}
      skipDelayDuration={0}
      disableHoverableContent
    >
      <RadixTooltip>
        <TooltipTrigger>{children}</TooltipTrigger>
        <TooltipContent className="bg-[#142428] text-white border-none z-[9999]">
          {content}
        </TooltipContent>
      </RadixTooltip>
    </TooltipProvider>
  );
}

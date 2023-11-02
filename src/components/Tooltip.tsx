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
      delayDuration={100}
      skipDelayDuration={100}
      disableHoverableContent
    >
      <RadixTooltip>
        <TooltipTrigger>{children}</TooltipTrigger>
        <TooltipContent className="bg-component-background text-white border-none">
          {content}
        </TooltipContent>
      </RadixTooltip>
    </TooltipProvider>
  );
}

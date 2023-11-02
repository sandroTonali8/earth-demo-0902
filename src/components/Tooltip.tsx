import { Tooltip as SemiTooltip } from "@douyinfe/semi-ui";
import React from "react";

import { useToggle } from "@/hooks/use-toggle";

import type { Position } from "@douyinfe/semi-ui/lib/es/tooltip";
import type { PropsWithChildren } from "react";

interface IProps {
  content: React.ReactNode;
  hideOnClick?: boolean;
  position?: Position;
}

export default function Tooltip({
  content,
  hideOnClick = false,
  position = "top",
  children,
}: PropsWithChildren<IProps>) {
  const [visible, toggleVisible] = useToggle(false);

  return (
    <SemiTooltip
      visible={visible}
      content={content}
      zIndex={10000}
      trigger={"custom"}
      position={position}
    >
      <span
        onMouseEnter={() => {
          toggleVisible(true);
        }}
        onMouseLeave={() => {
          toggleVisible(false);
        }}
        onMouseDown={() => {
          hideOnClick && toggleVisible(false);
        }}
      >
        {children}
      </span>
    </SemiTooltip>
  );
}

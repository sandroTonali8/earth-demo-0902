import clsx from "clsx";
import { useState } from "react";

import Icons from "@/components/Icons";
import useT from "@/hooks/use-t";

import type { ControlPosition, DraggableBounds } from "react-draggable";

type DragablePanelProps = {
  visible?: boolean;
  title?: React.ReactNode;
  bounds?: DraggableBounds;
  defaultPosition?: ControlPosition;
  style?: React.CSSProperties;
  className?: string;
  onClose?: () => void;
  children: React.ReactNode;
};

export const FixedPanel = (props: DragablePanelProps) => {
  const {
    visible = true,
    title,
    style: userStyle,
    className,
    onClose,
    children,
  } = props;

  const t = useT("control");

  return (
    <div
      style={userStyle}
      className={clsx(
        "z-10 bg-tools-background rounded broder-[0.5px] border-white/20",
        className,
        !visible && "hidden",
      )}
    >
      <div
        className={
          "flex justify-between overflow-hidden items-center cursor-auto p-3"
        }
      >
        <div
          className={"text-base text-white"}
          title={typeof title === "string" ? title : ""}
        >
          {title}
        </div>
        {onClose && (
          <span
            className={
              "text-white/70 text-sm cursor-pointer hover:text-white/90 transition-all"
            }
            title={t("close")}
            onClick={onClose}
          >
            <Icons.Close />
          </span>
        )}
      </div>
      {children}
    </div>
  );
};

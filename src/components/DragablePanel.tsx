import clsx from "clsx";
import { useState } from "react";
import Draggable from "react-draggable";

import Icons from "@/components/Icons";
import useT from "@/hooks/use-t";
import { cn } from "@/utils/shadcn";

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
  initDisabled?: boolean;
};

export const DragablePanel = (props: DragablePanelProps) => {
  const {
    visible = true,
    title,
    bounds,
    defaultPosition,
    style: userStyle,
    className,
    onClose,
    initDisabled = false,
    children,
  } = props;

  const t = useT("control");
  const [disable, setDisable] = useState(false);

  const noMove = {
    onTouchStart: () => !disable && setDisable(true),
    onMouseOver: () => !disable && setDisable(true),
    onMouseLeave: () => disable && setDisable(false),
  };

  return (
    // @ts-ignore
    <Draggable
      bounds={bounds}
      defaultPosition={defaultPosition}
      disabled={initDisabled || disable}
    >
      <div
        style={userStyle}
        className={clsx(
          "z-10 bg-[#24353E]/80 rounded broder-[0.5px] border-white/20 p-3.5 pt-[3.125rem]",
          className,
          initDisabled ? "cursor-auto" : "cursor-move",
          !visible && "hidden",
          ``,
        )}
      >
        <div
          className={cn(
            "flex justify-between overflow-hidden items-center border-b w-full border-[#384A54] h-[3.125rem] absolute top-0 left-0",
            initDisabled ? "cursor-auto" : "cursor-move",
          )}
        >
          <div
            {...noMove}
            className={"text-base text-white font-semibold ml-3.5"}
            title={typeof title === "string" ? title : ""}
          >
            {title}
          </div>
          {onClose && (
            <span
              {...noMove}
              className={
                "text-white/70 text-sm cursor-pointer hover:text-white/90 transition-all mr-3.5"
              }
              title={t("close")}
              onClick={onClose}
            >
              <Icons.Close />
            </span>
          )}
        </div>
        <div className="cursor-auto pt-3.5" {...noMove}>
          {children}
        </div>
      </div>
    </Draggable>
  );
};

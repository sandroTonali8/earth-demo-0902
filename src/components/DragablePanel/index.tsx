import clsx from "clsx";
import { useState } from "react";
import Draggable from "react-draggable";
import { Rnd } from "react-rnd";

import Icons from "@/components/Icons";

import styles from "./index.module.scss";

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

export const DragablePanel = (props: DragablePanelProps) => {
  const {
    visible = true,
    title,
    bounds,
    defaultPosition,
    style: userStyle,
    className,
    onClose,
    children,
  } = props;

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
      disabled={disable}
    >
      <div
        style={userStyle}
        className={clsx(
          "z-10 bg-component-background rounded broder-[0.5px] border-white/20 p-3 cursor-move",
          className,
          !visible && "hidden",
        )}
      >
        <div
          className={
            "flex justify-between overflow-hidden items-center cursor-auto"
          }
        >
          <div
            {...noMove}
            className={"text-base text-white"}
            title={typeof title === "string" ? title : ""}
          >
            {title}
          </div>
          {onClose && (
            <span
              {...noMove}
              className={
                "text-white/70 text-sm cursor-pointer hover:text-white/90 transition-all"
              }
              title="关闭"
              onClick={onClose}
            >
              <Icons.Close />
            </span>
          )}
        </div>
        <div className="cursor-auto" {...noMove}>
          {children}
        </div>
      </div>
    </Draggable>
  );
};

type RndDragablePanelProps = {
  visible?: boolean;
  enableResizing?: boolean;
  disableDragging?: boolean;
  bounds?: string;
  default?: {
    x: number;
    y: number;
    width?: number | string;
    height?: number | string;
  };
  style?: React.CSSProperties;
  className?: string;
  children: React.ReactNode;
  title?: React.ReactNode;
  contentDraggable?: boolean;
  onClose?: () => void;
  destroyOnClose?: boolean;
  zIndex?: number;
};

export const RndDragablePanel = (props: RndDragablePanelProps) => {
  const {
    visible = true,
    disableDragging = false,
    enableResizing = false,
    bounds = "parent",
    style: userStyle,
    className,
    children,
    title = null,
    contentDraggable = false,
    onClose,
    destroyOnClose = false,
    zIndex,
  } = props;
  const [disable, setDisable] = useState(false);

  const noMove = {
    onTouchStart: () => !disable && setDisable(true),
    onMouseOver: () => !disable && setDisable(true),
    onMouseLeave: () => disable && setDisable(false),
  };

  return (
    <Rnd
      bounds={bounds}
      className={visible ? styles.show : styles.hide}
      enableResizing={enableResizing}
      disableDragging={disableDragging ? true : disable}
      style={{ zIndex, ...userStyle }}
      default={
        props.default
          ? { width: "auto", height: "auto", ...props.default }
          : undefined
      }
    >
      <div
        className={`${className} ${styles.dragPanel} ${
          visible ? styles.show : styles.hide
        }`}
      >
        <div className={styles.header}>
          <div {...noMove} className={styles.title}>
            {title}
          </div>
          {onClose && (
            <span
              {...noMove}
              className={styles.closebtn}
              title="关闭"
              onClick={onClose}
            >
              <Icons.Close />
            </span>
          )}
        </div>
        <div
          {...(!contentDraggable ? noMove : {})}
          className={styles.dragContent}
        >
          {destroyOnClose === false ? children : visible && children}
        </div>
      </div>
    </Rnd>
  );
};

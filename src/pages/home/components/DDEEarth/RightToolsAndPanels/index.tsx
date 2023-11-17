import useUrlState from "@ahooksjs/use-url-state";
import clsx from "clsx";
import { useEffect, useMemo, useRef, useState } from "react";

import { DragablePanel } from "@/components/DragablePanel";
import Icons from "@/components/Icons";
import Tooltip from "@/components/Tooltip";
import useT from "@/hooks/use-t";
import { cn } from "@/utils/shadcn";

import style from "./index.module.scss";

import DataManager, { DoubleEarthDataManager } from "../DataManager";
import DeepTimeGeo from "../DeepTimeGeo";
import ProfileMap from "../ProfileMap";
import RotateTimeLine from "../RotateTimeLine";
import TimeSeries from "../TimeSeries";
import Panel from "./Panel";
import DrawLineBtn from "./components/drawLineBtn";

export type PanelItem<T = string> = {
  key: T;
  name: string;
  icon: React.ReactNode;
  component?: React.ReactNode | null;
  /** 关联的url参数 */
  relates?: string[];
  noTitle?: boolean;
  position?: "left" | "default";
  show?: boolean;
  extend?: React.ReactNode | null;
};

export default function RightToolsAndPanels() {
  const t = useT("map.menu");
  const [activeMenu, setActiveMenu] = useState<string>();
  const [queryParams, setQueryParams] = useUrlState<Record<string, any>>({});

  const [isDrawLine, setIsDrawLine] = useState<boolean>(false);
  const drawEnd = (coors: number[][]) => {
    setIsDrawLine(true);
  };

  const showDoubleEarth = useMemo(() => {
    return !(queryParams.double === "false");
  }, [queryParams.double]);

  const Menus = useMemo(() => {
    return [
      {
        name: showDoubleEarth ? t("leftLayerManager") : t("layerManager"),
        key: "layer",
        icon: <Icons.Layer className="text-lg" />,
        component: <DataManager />,
      },
      showDoubleEarth
        ? {
            name: t("rightLayerManger"),
            key: "doubleLayer",
            icon: <Icons.LayerManager2 className="text-lg" />,
            component: <DoubleEarthDataManager />,
          }
        : undefined,
      {
        name: t("tool"),
        key: "tool",
        icon: <Icons.Tool className="text-lg" />,
      },
    ].filter((item) => !!item) as PanelItem[];
  }, [showDoubleEarth]);

  const Tools: PanelItem[] = [
    {
      name: t("lineChart"),
      key: "lineChart",
      icon: <Icons.LineChart className="text-lg" />,
      component: <TimeSeries />,
      relates: ["dataset"],
    },
    {
      name: t("app"),
      key: "app",
      icon: <Icons.App className="text-lg" />,
    },
  ];

  const bigTools: PanelItem[] = [
    {
      name: t("deepTimeGeo"),
      key: "deepTimeGeo",
      noTitle: true,
      position: "left",
      icon: <Icons.Geology className="text-lg" />,
      component: <DeepTimeGeo />,
    },
    {
      name: t("ProfileMap"),
      key: "profileMap",
      noTitle: true,
      position: "left",
      icon: <Icons.ProfileBtn className="text-lg" />,
      component: <ProfileMap />,
      extend: <DrawLineBtn finishDraw={drawEnd} />,
    },
  ];

  const onSwitchTool = (tool: string, open = true) => {
    const params: any = {
      [tool]: open ? "true" : undefined,
    };
    if (tool === "profileMap") setIsDrawLine(false);

    /** 移除关联url参数 */
    if (!open)
      Tools.find((item) => item.key === tool)?.relates?.map((k) => {
        params[k] = undefined;
      });
    setQueryParams(params);
  };

  const bgClass =
    "bg-component-background rounded-[20px] flex flex-col gap-2 items-center border-[0.5px] border-white/20";

  return (
    <>
      <div
        className={cn(
          "absolute right-5 top-20 z-10 flex flex-col gap-3 items-end",
          style.menus,
        )}
      >
        <div className=" flex flex-col gap-3 w-fit">
          <div className={clsx(bgClass, "px-1 py-3")}>
            {Menus.map((item) => (
              <Tooltip key={item.key} content={item.name}>
                <div
                  className={clsx(
                    "btn",
                    activeMenu === item.key && "!bg-primary",
                  )}
                  onClick={() =>
                    setActiveMenu((old) =>
                      old === item.key ? undefined : item.key,
                    )
                  }
                >
                  {item.icon}
                </div>
              </Tooltip>
            ))}
          </div>
          {Tools.map((item) => {
            const active = queryParams[item.key] === "true";
            return (
              <Tooltip key={item.key} content={item.name}>
                <div className={clsx(bgClass)}>
                  <div
                    className={clsx(
                      "btn relative",
                      "!rounded-full !w-10 !h-10 ",
                      active && "!bg-primary",
                    )}
                    onClick={() => onSwitchTool(item.key, !active)}
                  >
                    {item.icon}
                  </div>
                </div>
              </Tooltip>
            );
          })}
        </div>
        <div className="mt-8 flex flex-col gap-3">
          {bigTools.map((item) => {
            const active = queryParams[item.key] === "true";
            return (
              <Tooltip key={item.key} content={item.name}>
                <div className={"group " + item.extend ? style.extendBox : ""}>
                  <div
                    className={cn(
                      " bg-component-background border-[0.5px] border-white/20 !rounded-full cursor-pointer flex items-center h-10 px-[0.125rem] parent:hover",
                      style.bigTool,
                    )}
                    onClick={() => onSwitchTool(item.key, !active)}
                  >
                    <div
                      className={cn(
                        style.bigToolIcon,
                        "inline-flex cursor-pointer items-center justify-center text-sm font-medium focus:outline-none focus:bg-primary fill-white disabled:pointer-events-none disabled:opacity-50 data-[state=open]:bg-transparent relative rounded-full w-9 h-9 bg-white/[0.15] group-hover:bg-primary/80",
                        ((item.key != "profileMap" && active) ||
                          (item.key === "profileMap" && isDrawLine)) &&
                          "!bg-primary",
                      )}
                    >
                      {item.icon}
                    </div>
                    <div className="text-white flex-1 p-[11px] text-center">
                      {item.name}
                    </div>
                  </div>
                  {item.extend && active ? item.extend : ""}
                </div>
              </Tooltip>
            );
          })}
        </div>
      </div>

      {Menus.map((item) => {
        const active = item.key === activeMenu;
        if (!item.component) return null;
        return (
          <Panel
            key={"panel" + item.key}
            open={active}
            onClose={() => setActiveMenu(undefined)}
            className="absolute right-24 top-20 z-20"
            title={item.name}
          >
            {item.component}
          </Panel>
        );
      })}

      {Tools.concat(bigTools).map((item) => {
        const active = queryParams[item.key] === "true";
        if (!item.component) return null;
        const positions = {
          left:
            item.key == "profileMap"
              ? "left-[50%] top-[50%] !translate-x-[-50%] !translate-y-[-50%] border border-[#545E60]"
              : "left-10 top-40",
          default: "right-20 bottom-40",
        };
        const position = item?.position
          ? positions[item?.position]
          : positions.default;
        switch (item.key) {
          case "deepTimeGeo":
            return (
              <>
                <DragablePanel
                  className={clsx("absolute", position)}
                  key={"panel" + item.key}
                  visible={active}
                  onClose={() => {
                    onSwitchTool(item.key, false);
                  }}
                  title={!item.noTitle ? item.name : null}
                >
                  {active && item.component}
                </DragablePanel>
                {active && (
                  <div className="fixed bottom-0 w-[100%] h-[80px] z-50">
                    <RotateTimeLine
                      onChange={(cvalue) => {
                        console.log(cvalue);
                      }}
                    />
                  </div>
                )}
              </>
            );
          default:
            return (
              <DragablePanel
                className={clsx("absolute", position)}
                key={"panel" + item.key}
                visible={item.extend && !isDrawLine ? false : active}
                onClose={() => {
                  onSwitchTool(item.key, false);
                }}
                title={!item.noTitle ? item.name : null}
              >
                {active && item.component}
              </DragablePanel>
            );
        }
      })}
    </>
  );
}

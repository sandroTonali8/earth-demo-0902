import useUrlState from "@ahooksjs/use-url-state";
import clsx from "clsx";
import { useState } from "react";

import { DragablePanel } from "@/components/DragablePanel";
import Icons from "@/components/Icons";
import Tooltip from "@/components/Tooltip";
import useT from "@/hooks/use-t";

import DataManager from "../DataManager";
import DataTypes from "../DataTypes";
import TimeSeries from "../TimeSeries";
import Panel from "./Panel";

export type PanelItem<T = string> = {
  key: T;
  name: string;
  icon: React.ReactNode;
  component?: React.ReactNode | null;
  /** 关联的url参数 */
  relates?: string[];
  position?: "left" | "default";
};

export default function RightToolsAndPanels() {
  const t = useT("map.menu");
  const [activeMenu, setActiveMenu] = useState<string>();
  const [queryParams, setQueryParams] = useUrlState<Record<string, any>>({});

  const Menus: PanelItem[] = [
    {
      name: t("layer"),
      key: "layer",
      icon: <Icons.Layer className="text-lg" />,
      component: <DataManager />,
    },
    {
      name: t("tool"),
      key: "tool",
      icon: <Icons.Tool className="text-lg" />,
    },
    {
      name: t("analysis"),
      key: "analysis",
      icon: <Icons.Analysis className="text-lg" />,
    },
    {
      name: t("layerSplit"),
      key: "layerSplit",
      icon: <Icons.LayerSplit className="text-lg" />,
    },
  ];

  const Tools: PanelItem[] = [
    {
      name: t("lineChart"),
      key: "lineChart",
      icon: <Icons.LineChart className="text-lg" />,
      component: <TimeSeries />,
      relates: ["dataset", "lon", "lat"],
    },
    {
      name: t("app"),
      key: "app",
      icon: <Icons.App className="text-lg" />,
    },
    {
      name: "deepTimeGeo",
      key: "deepTimeGeo",
      position: "left",
      icon: <Icons.Geo className="text-lg" />,
      component: <DataTypes />,
    },
  ];

  const onSwitchTool = (tool: string, open = true) => {
    const params: any = {
      [tool]: open ? "true" : undefined,
    };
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
      <div className="absolute right-5 top-20 z-10 flex flex-col gap-3">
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
            <div key={item.key} className={clsx(bgClass)}>
              <Tooltip content={item.name}>
                <div
                  className={clsx(
                    "btn relative",
                    "!rounded-full !w-10 !h-10",
                    active && "!bg-primary",
                  )}
                  onClick={() => onSwitchTool(item.key, !active)}
                >
                  {item.icon}
                </div>
              </Tooltip>
            </div>
          );
        })}
      </div>

      <div className={"right-24 top-20 z-10 absolute "}>
        {Menus.map((item) => {
          const active = item.key === activeMenu;
          if (!item.component) return null;
          return (
            <Panel
              key={"panel" + item.key}
              open={active}
              onClose={() => setActiveMenu(undefined)}
              title={item.name}
            >
              {item.component}
            </Panel>
          );
        })}
      </div>
      {Tools.map((item) => {
        const active = queryParams[item.key] === "true";
        if (!item.component) return null;
        const positions = {
          left: "left-5 top-40",
          default: "right-20 bottom-40",
        };
        const position = item?.position
          ? positions[item?.position]
          : positions.default;
        return (
          <DragablePanel
            className={clsx("absolute", position)}
            key={"panel" + item.key}
            visible={active}
            onClose={() => {
              onSwitchTool(item.key, false);
            }}
            title={item.name}
          >
            {active && item.component}
          </DragablePanel>
        );
      })}
    </>
  );
}

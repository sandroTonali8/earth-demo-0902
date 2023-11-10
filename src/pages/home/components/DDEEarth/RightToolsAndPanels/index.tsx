import useUrlState from "@ahooksjs/use-url-state";
import clsx from "clsx";
import { useState } from "react";

import { DragablePanel } from "@/components/DragablePanel";
import Icons from "@/components/Icons";
import Tooltip from "@/components/Tooltip";
import useT from "@/hooks/use-t";
import { cn } from "@/utils/shadcn";

import DataManager from "../DataManager";
import DeepTimeGeo from "../DeepTimeGeo/index";
import ProfileMap from "../ProfileMap";
import TimeSeries from "../TimeSeries";
import Panel from "./Panel";

export type PanelItem<T = string> = {
  key: T;
  name: string;
  icon: React.ReactNode;
  component?: React.ReactNode | null;
  /** 关联的url参数 */
  relates?: string[];
  noTitle?: boolean;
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
      name: t("baseMap"),
      key: "baseMap",
      icon: <Icons.BaseMap className="text-lg" />,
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
    // {
    //   name: t("deepTimeGeo"),
    //   key: "deepTimeGeo",
    //   noTitle: true,
    //   position: "left",
    //   icon: <Icons.RightBtn className="text-lg" />,
    //   component: <DeepTimeGeo />,
    // },
    // {
    //   name: "Profile map",
    //   key: "profileMap",
    //   noTitle: true,
    //   position: "left",
    //   icon: <Icons.GeoBtn className="text-lg" />,
    //   component: <ProfileMap />,
    // },
  ];

  const bigTools: PanelItem[] = [
    // {
    //   name: t("deepTimeGeo"),
    //   key: "deepTimeGeo",
    //   noTitle: true,
    //   position: "left",
    //   icon: <Icons.GeoBtn className="text-lg" />,
    //   component: <DeepTimeGeo />,
    // },
    // {暂时隐藏
    //   name: "Profile map",
    //   key: "profileMap",
    //   noTitle: true,
    //   position: "left",
    //   icon: <Icons.Geo className="text-lg" />,
    //   component: <ProfileMap />,
    // },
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
      <div className="absolute right-5 top-20 z-10 flex flex-col gap-3 items-end">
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
                      "!rounded-full !w-10 !h-10",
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
        <div>
          {bigTools.map((item) => {
            const active = queryParams[item.key] === "true";
            return (
              <Tooltip key={item.key} content={item.name}>
                <div
                  className={cn(
                    "rounded-[10px] border-2 bg-component-background border-white/20 box-border !w-[78px]",
                    active && "border-orange-400",
                  )}
                >
                  <div
                    className={clsx(
                      "relative cursor-pointer flex items-center p-1 w-full",
                    )}
                    onClick={() => onSwitchTool(item.key, !active)}
                  >
                    <div className="w-[30px] h-[30px]">{item.icon}</div>
                    <div className="text-white text-center line-clamp-2">
                      {item.name}
                    </div>
                  </div>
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
            className="absolute right-24 top-20 z-10"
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
        return (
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
        );
      })}
    </>
  );
}

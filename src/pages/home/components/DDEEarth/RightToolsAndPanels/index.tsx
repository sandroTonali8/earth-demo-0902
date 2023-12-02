import useUrlState from "@ahooksjs/use-url-state";
import clsx from "clsx";
import { useEffect, useMemo, useRef, useState } from "react";

import CloseBtn from "@/components/CloseBtn";
import { DragablePanel } from "@/components/DragablePanel";
import Icons from "@/components/Icons";
import Legend from "@/components/Legend";
import Tooltip from "@/components/Tooltip";
import useT from "@/hooks/use-t";
import { cn } from "@/utils/shadcn";

import style from "./index.module.scss";

import BaseMap from "../BaseMap";
import DataManager, { DoubleEarthDataManager } from "../DataManager";
import DeepTimeGeo from "../DeepTimeGeo";
import GeoReconstructor from "../GeoReconstructor";
import ProfileMap from "../ProfileMap";
import RotateTimeLine from "../RotateTimeLine";
import ShowCase from "../ShowCase";
import TimeSeries from "../TimeSeries";
import DeeptimeGeoBtn from "./DeeptimeGeoBtn";
import DigitalOutcropBtn from "./DigitalOutcropBtn";
import Panel from "./Panel";
import ProfileMapBtn from "./ProfileMapBtn";

export type PanelItem<T = string> = {
  key: T;
  name: string;
  icon: React.ReactNode;
  component?: React.ReactNode | null;
  /** 关联的url参数 */
  relates?: string[];
  noTitle?: boolean;
  show?: boolean;
  extend?: React.ReactNode | null;
  onClick?: () => void;
  positionStyle?: string;
};

export default function RightToolsAndPanels() {
  const t = useT("map.menu");
  const [activeMenu, setActiveMenu] = useState<string>();
  const [queryParams, setQueryParams] = useUrlState<Record<string, any>>({});
  const [showBlck, setShowBlck] = useState(false);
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
        name: t("baseMap"),
        key: "baseMap",
        icon: <Icons.BaseMap className="text-lg" />,
        component: <BaseMap />,
      },
    ].filter((item) => !!item) as PanelItem[];
  }, [showDoubleEarth, t]);

  const Tools: PanelItem[] = [
    {
      name: t("lineChart"),
      key: "lineChart",
      icon: <Icons.LineChart className="text-lg" />,
      component: <TimeSeries />,
      relates: ["dataset"],
    },
    {
      name: "legend",
      key: "legend",
      icon: <Icons.LegendIcon className="text-lg" />,
      component: <Legend />,
      positionStyle: "right-60",
    },
    // {
    //   name: t("app"),
    //   key: "app",
    //   icon: <Icons.App className="text-lg" />,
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
        <div
          className="mt-8 relative flex flex-col items-center"
          onMouseLeave={() => setShowBlck(false)}
        >
          <div
            className={cn(
              "cursor-pointer absolute bg-primary rounded-full z-20 p-3 overflow-hidden",
              showBlck ? "hidden" : "block",
            )}
            onMouseEnter={() => setShowBlck(true)}
          >
            <Icons.Geology className="text-lg" />
          </div>
          <div
            className={cn(
              "bg-component-background mt-11 flex flex-col transition-all  duration-300 overflow-hidden rounded-[22px] border-white/20",
              showBlck ? "max-h-96 border-[0.5px] " : "max-h-0",
            )}
          >
            <DeeptimeGeoBtn />
            <ProfileMapBtn />
            <DigitalOutcropBtn />
            <ShowCase />
          </div>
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

      {Tools.map((item) => {
        const active = queryParams[item.key] === "true";
        if (!item.component) return null;
        else
          return (
            <DragablePanel
              className={clsx(
                "absolute",
                "right-20 bottom-40",
                item?.positionStyle,
              )}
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

      {queryParams.deepTimeGeo === "true" && (
        <>
          {/* <div className="absolute left-10 top-1/2 -translate-y-1/2 bg-component-background p-4 pt-8 z-20 rounded-lg">
            <CloseBtn
              onClick={() => {
                setQueryParams({
                  deepTimeGeo: undefined,
                  age: undefined,
                  reconstructType: undefined,
                });
              }}
            />
            <DeepTimeGeo />
          </div> */}
          <div className="fixed bottom-0 w-[calc(100%-15rem)] h-20 z-20">
            <RotateTimeLine />
          </div>
          <GeoReconstructor />
        </>
      )}
      <div
        className={cn(
          "absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 bg-component-background p-4 pt-8 z-20 rounded-lg animate-faster animate-fadeIn",
          queryParams.profileMap !== "true" && "hidden",
        )}
      >
        <CloseBtn
          onClick={() => {
            setQueryParams({
              profileMap: undefined,
              line: undefined,
            });
          }}
        />
        <ProfileMap />
      </div>
    </>
  );
}

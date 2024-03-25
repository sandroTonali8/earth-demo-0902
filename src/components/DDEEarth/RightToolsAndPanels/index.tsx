import useUrlState from "@ahooksjs/use-url-state";
import { Collapsible, Popover } from "@douyinfe/semi-ui";
import clsx from "clsx";
import { Children, useEffect, useMemo, useState } from "react";

import { DragablePanel } from "@/components/DragablePanel";
import { FixedPanel } from "@/components/FixedPanel";
import Icons from "@/components/Icons";
import Legend from "@/components/Legend";
import ScalablePanel from "@/components/ScalablePanel";
import Tooltip from "@/components/Tooltip";
import TopIcons from "@/components/TopIcons";
import { eventEmitter } from "@/event";
import { closeRightPanel, openRightPanel } from "@/event";
import useShowDoubleEarth from "@/hooks/use-show-double-earth";
import useT from "@/hooks/use-t";
import { cn } from "@/utils/shadcn";

import style from "./index.module.scss";

import BaseMap from "../BaseMap";
import DataManager, { DoubleEarthDataManager } from "../DataManager";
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
  position?: "left" | "right";
};

export default function RightToolsAndPanels() {
  const t = useT("map.menu");
  const [activeMenu, setActiveMenu] = useState<string>();
  const [queryParams, setQueryParams] = useUrlState<Record<string, any>>({});
  const showDoubleEarth = useShowDoubleEarth();
  const [isOpenColl, setOpenColl] = useState(
    queryParams.profileMap === "true" || queryParams.deepTimeGeo === "true",
  );
  const [showProfileMap, setShowProfileMap] = useState("hode");

  useEffect(() => {
    eventEmitter.on("open_legend", () => {
      setQueryParams({ legend: "true" });
    });

    eventEmitter.on("close_legend", () => {
      setQueryParams({ legend: undefined });
    });

    eventEmitter.on("open_layerManage", () => {
      setActiveMenu("layer");
    });

    eventEmitter.on("open_doubleLayerManage", () => {
      setActiveMenu("doubleLayer");
    });

    return () => {
      eventEmitter.off("open_legend");
      eventEmitter.off("close_legend");
      eventEmitter.off("open_layerManage");
      eventEmitter.off("open_doubleLayerManage");
    };
  }, []);

  useEffect(() => {
    if (
      queryParams["lineChart"] === "true" &&
      queryParams["legend"] === "true"
    ) {
      setQueryParams({ legend: undefined });
    }
  }, [queryParams["lineChart"]]);

  useEffect(() => {
    if (queryParams["profileMap"] === "true") {
      setQueryParams({
        deepTimeGeo: undefined,
        lat: undefined,
        lon: undefined,
      });
      setShowProfileMap("on");
      setTimeout(() => {
        setShowProfileMap("off");
      }, 0);
      if (activeMenu === "layer") {
        setActiveMenu("");
      }
    }
  }, [queryParams["profileMap"]]);

  useEffect(() => {
    if (queryParams["deepTimeGeo"] === "true") {
      setShowProfileMap("hode");
      if (activeMenu === "layer") {
        setActiveMenu("");
      }
      setQueryParams({
        profileMap: undefined,
        line: undefined,
      });
    }
  }, [queryParams["deepTimeGeo"]]);

  const setParamsClose = () => {
    setQueryParams({
      profileMap: undefined,
      line: undefined,
      deepTimeGeo: undefined,
      lat: undefined,
      lon: undefined,
    });
  };

  const Menus = useMemo(() => {
    return [
      {
        name: showDoubleEarth ? t("leftLayerManager") : t("layerManager"),
        key: "layer",
        icon: <Icons.Layer className="text-lg" />,
        position: "right",
        component: <DataManager />,
      },
      showDoubleEarth
        ? {
            name: t("rightLayerManger"),
            key: "doubleLayer",
            icon: <Icons.LayerManager2 className="text-lg" />,
            position: "right",
            component: <DoubleEarthDataManager />,
          }
        : undefined,
      {
        name: t("legend"),
        key: "legend",
        icon: <Icons.LegendIconN className="text-lg" />,
        component: <Legend />,
        position: "left",
        positionStyle: "relative w-[300px] top-10 right-2",
      },
      {
        name: t("baseMap"),
        key: "baseMap",
        position: "left",
        icon: <Icons.BaseMap className="text-lg" />,
        component: <BaseMap />,
        positionStyle: "absolute right-[3rem] top-20",
      },
      {
        name: t("lineChart"),
        key: "lineChart",
        icon: <Icons.LineChartN className="text-lg" />,
        component: <TimeSeries />,
        position: "left",
        relates: ["dataset"],
        positionStyle: "absolute right-[3rem] top-[8.5rem] z-20",
      },
    ].filter((item) => !!item) as PanelItem[];
  }, [showDoubleEarth, t]);

  const Apps = useMemo(() => {
    return [
      {
        name: t("deepTimeGeo"),
        key: "deepTimeGeo",
        component: <DeeptimeGeoBtn />,
      },
      {
        name: t("ProfileMap"),
        key: "ProfileMap",
        component: <ProfileMapBtn />,
      },
      {
        name: t("digitalOutcrop"),
        key: "digitalOutcrop",
        component: <DigitalOutcropBtn />,
      },
      {
        name: t("showCase"),
        key: "showCase",
        component: <ShowCase />,
      },
    ];
  }, [t]);

  // 控制legend的显隐
  const onSwitchTool = (tool: string, open = true) => {
    const params: any = {
      [tool]: open ? "true" : undefined,
    };
    /** 移除关联url参数 */
    if (!open) {
      Menus.find((item) => item.key === tool)?.relates?.map((k) => {
        params[k] = undefined;
      });
    } else {
      if (activeMenu === "lineChart" || activeMenu === "baseMap") {
        setActiveMenu(undefined);
      }
    }
    setQueryParams(params);
  };

  // 控制非legend的显示
  const openRight = useMemo(() => {
    if (activeMenu === "layer" || activeMenu === "doubleLayer") {
      openRightPanel();
      setParamsClose();
      return true;
    } else {
      if (activeMenu === "lineChart" || activeMenu === "baseMap") {
        onSwitchTool("legend", false);
      }
      closeRightPanel();
      return false;
    }
  }, [activeMenu]);

  // 控制非legend的关闭
  const panelChange = () => {
    setActiveMenu("");
  };

  const toggleOpenColl = () => {
    setOpenColl(!isOpenColl);
  };

  const getDragable = (item: any, active: boolean) => {
    return (
      <FixedPanel
        className={clsx(item?.positionStyle)}
        key={"panel" + item.key}
        visible={active}
        style={{ backdropFilter: "blur(10px)" }}
        onClose={() => {
          onSwitchTool(item.key, false);
          panelChange();
        }}
        title={!item.noTitle ? item.name : null}
      >
        {active && item.component}
      </FixedPanel>
    );
  };

  const bgClass =
    "bg-tools-background w-10 rounded-lg flex flex-col gap-1 items-center";

  const SegmentBox = ({ children }: { children: React.ReactNode }) => {
    return (
      <>
        <div className={style.d_line} />
        {children}
        <div className={style.d_line} />
      </>
    );
  };

  return (
    <>
      <div
        className={cn(
          "absolute top-3.5 z-10 flex flex-col gap-3 items-end transition-all duration-75 ease-in-out",
          openRight ? "right-[19.625rem]" : "right-3.5",
          style.menus,
        )}
      >
        <div className="flex">
          {Menus.map((item) => {
            if (item.position === "left") {
              const active_l =
                queryParams[item.key] === "true" || activeMenu === item.key;
              return getDragable(item, active_l);
            } else {
              return null;
            }
          })}

          <div className="flex flex-col gap-2 items-center w-fit">
            <div className={clsx(bgClass, "py-2")}>
              {Menus.map((item) => {
                const active = queryParams[item.key] === "true";
                const Component = (
                  <Tooltip key={item.key} content={item.name}>
                    <div
                      className={clsx(
                        "btn",
                        activeMenu === item.key &&
                          "!bg-primary " + style.svgBox,
                        active && "!bg-primary " + style.svgBox,
                      )}
                      onClick={() => {
                        if (item.key === "legend") {
                          onSwitchTool(item.key, !active);
                        } else {
                          setActiveMenu((old) =>
                            old === item.key ? undefined : item.key,
                          );
                        }
                      }}
                    >
                      {item.icon}
                    </div>
                  </Tooltip>
                );
                return item.key === "lineChart" ? (
                  <SegmentBox key={item.key}>{Component}</SegmentBox>
                ) : (
                  Component
                );
              })}

              <TopIcons />
            </div>

            <div className="flex flex-col bg-tools-background rounded-lg w-10 p-1 items-center">
              <Tooltip content={t("app")}>
                <div
                  className={cn(
                    "cursor-pointer rounded-lg z-20 w-8 h-8 flex justify-center items-center overflow-hidden hover:bg-primary",
                    isOpenColl && "bg-[#384A54]",
                  )}
                  onClick={() => toggleOpenColl()}
                >
                  {isOpenColl ? (
                    <Icons.ArrowTop className="text-lg" />
                  ) : (
                    <Icons.App className="text-lg" />
                  )}
                </div>
              </Tooltip>
              <Collapsible isOpen={isOpenColl}>
                <div className="flex flex-col items-center gap-1 mt-1">
                  {Apps.map((item) => {
                    return item.key === "ProfileMap" ? (
                      <div key={item.key}>{item.component}</div>
                    ) : (
                      <Tooltip key={item.key} content={item.name}>
                        <div>{item.component}</div>
                      </Tooltip>
                    );
                  })}
                </div>
              </Collapsible>
            </div>
          </div>
        </div>
      </div>

      {Menus.map((item) => {
        const active = item.key === activeMenu;
        if (!item.component || item.position === "left") return null;
        if (item.key === "layer" || item.key === "doubleLayer") {
          return (
            <div
              className="h-full w-0 absolute top-0 right-0"
              key={"panel" + item.key}
            >
              <ScalablePanel
                unExpandedStyle={{
                  transform: "translateX(-100%)",
                }}
                className="h-[calc(100%)]"
                position={"right"}
                controlSwitch={active ? "off" : "on"}
                hideBtn={true}
                showClose={true}
                changeExpanded={panelChange}
              >
                <div className="w-[300px] h-full bg-tools-background">
                  {item.component}
                </div>
              </ScalablePanel>
            </div>
          );
        } else {
          return (
            <Panel
              key={"panel" + item.key}
              open={active}
              onClose={() => setActiveMenu(undefined)}
              className={item.positionStyle}
              title={item.name}
            >
              {item.component}
            </Panel>
          );
        }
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
          <div className="fixed bottom-0 w-[calc(100%-13rem)] h-20 z-8">
            <RotateTimeLine />
          </div>
          <GeoReconstructor />
        </>
      )}
      <div
        className={cn(
          "absolute w-full h-0 left-0 bottom-0 bg-tools-background z-20 rounded-lg animate-faster animate-fadeIn",
          queryParams.profileMap !== "true" && "hidden",
        )}
      >
        <ScalablePanel
          unExpandedStyle={{
            transform: "translateY(-100%)",
          }}
          className="w-[calc(100%)]"
          position={"bottom"}
          controlSwitch={showProfileMap}
          defaultOpen={true}
          showClose={true}
          // changeExpanded={panelChange}
          onClosePanel={() => {
            setQueryParams({
              profileMap: undefined,
              line: undefined,
            });
          }}
        >
          <ProfileMap />
        </ScalablePanel>
      </div>
    </>
  );
}

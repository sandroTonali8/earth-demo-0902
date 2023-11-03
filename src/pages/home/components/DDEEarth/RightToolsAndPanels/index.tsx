import clsx from "clsx";
import { useState } from "react";

import Icons from "@/components/Icons";
import Tooltip from "@/components/Tooltip";
import useT from "@/hooks/use-t";

import DataManager from "../DataManager";
import Panel from "./Panel";

export type PanelItem<T = string> = {
  key: T;
  name: string;
  icon: React.ReactNode;
  component?: React.ReactNode | null;
};

export default function RightToolsAndPanels() {
  const t = useT("map.menu");
  const [activeMenu, setActiveMenu] = useState<string>();
  const [activeKeys, setActiveKeys] = useState<Record<string, boolean>>({
    lineChart: false,
    app: false,
  });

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

  const Tools = [
    {
      name: t("lineChart"),
      key: "lineChart",
      icon: <Icons.LineChart className="text-lg" />,
    },
    {
      name: t("app"),
      key: "app",
      icon: <Icons.App className="text-lg" />,
    },
  ];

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

        {Tools.map((item) => (
          <div key={item.key} className={clsx(bgClass)}>
            <Tooltip content={item.name}>
              <div
                className={clsx(
                  "btn",
                  "!rounded-full !w-10 !h-10",
                  activeKeys[item.key] && "!bg-primary",
                )}
                onClick={() =>
                  setActiveKeys((old) => ({
                    ...old,
                    [item.key]: !old[item.key],
                  }))
                }
              >
                {item.icon}
              </div>
            </Tooltip>
          </div>
        ))}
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
    </>
  );
}

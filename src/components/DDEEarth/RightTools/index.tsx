import clsx from "clsx";
import { useState } from "react";

import Icons from "@/components/Icons";
import Tooltip from "@/components/Tooltip";
import useT from "@/hooks/use-t";

export default function RightTools() {
  const t = useT("map.menu");
  const [activeMenu, setActiveMenu] = useState<string>();
  const [activeKeys, setActiveKeys] = useState<Record<string, boolean>>({
    lineChart: false,
    app: false,
  });

  const Menus = [
    {
      name: t("layer"),
      key: "layer",
      icon: <Icons.Layer className="text-lg" />,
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

  return (
    <div className="absolute right-5 top-20 z-10 flex flex-col gap-4">
      <div
        className={clsx(
          "bg-component-background rounded-[20px] flex flex-col gap-2 p-1 items-center py-3",
        )}
      >
        {Menus.map((item) => (
          <Tooltip key={item.key} content={item.name}>
            <div
              className={clsx("btn", activeMenu === item.key && "!bg-primary")}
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
        <div
          key={item.key}
          className={clsx(
            "bg-component-background rounded-[20px] flex flex-col gap-2 items-center shadow",
          )}
        >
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
  );
}

import useUrlState from "@ahooksjs/use-url-state";
import clsx from "clsx";
import { useAtom } from "jotai";
import { type ReactNode, useMemo } from "react";

import Icons from "@/components/Icons";
import Tooltip from "@/components/Tooltip";
import { reporterAtom } from "@/globals/reporter";
import useShowDoubleEarth from "@/hooks/use-show-double-earth";
import useT from "@/hooks/use-t";

import style from "./index.module.scss";

export default function TopIcons() {
  const t = useT("header");
  const [params, setParams] = useUrlState();
  const showDoubleEarth = useShowDoubleEarth();
  const [reporter] = useAtom(reporterAtom);

  const IconList = useMemo(() => {
    return [
      {
        key: "double",
        title: t("doubleEarth"),
        icon:
          params["double"] == "true" ? (
            <Icons.DoubleEarth className="text-lg m-1" />
          ) : (
            <Icons.DoubleBtn className="text-lg m-1" />
          ),
        onClick: () => {
          const doubleValue = showDoubleEarth ? undefined : "true";
          setParams({
            double: doubleValue,
          });
          reporter?.sendClkEvent("clk", "EarthExplorer_tools_doubleChange", {
            show: !showDoubleEarth,
          });
        },
        active: showDoubleEarth,
      },
      {
        key: "graticule",
        title: t("graticule"),
        icon: <Icons.Globe className="text-lg" />,
        onClick: () => {
          const graticuleValue =
            params["graticule"] === "true" ? undefined : "true";
          setParams({
            graticule: graticuleValue,
          });
          reporter?.sendClkEvent("clk", "EarthExplorer_tools_graticules", {
            show: !!graticuleValue,
          });
        },
        active: params["graticule"] === "true",
      },
    ] as {
      key: string;
      icon: ReactNode;
      title?: ReactNode;
      name?: string;
      onClick?: () => void;
      active?: boolean;
    }[];
  }, [params]);

  return (
    <div className="flex gap-1 flex-col">
      {IconList.map((item, i) => {
        const Div = (
          <div
            key={item.key}
            className={clsx(
              "w-8 h-8 rounded-lg text-white flex justify-center items-center cursor-pointer hover:bg-primary",
              item.active && "!bg-primary " + style.svgBox,
            )}
            onClick={item.onClick}
          >
            {item.icon}
            {!!item.name && (
              <span className="text-sm text-white mr-2">{item.name}</span>
            )}
          </div>
        );
        return (
          <Tooltip key={item.key} content={item.title}>
            {Div}
          </Tooltip>
        );
      })}
    </div>
  );
}

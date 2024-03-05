import useUrlState from "@ahooksjs/use-url-state";
import clsx from "clsx";
import { type ReactNode, useMemo } from "react";

import Icons from "@/components/Icons";
import Tooltip from "@/components/Tooltip";
import useShowDoubleEarth from "@/hooks/use-show-double-earth";
import useT from "@/hooks/use-t";

import User from "../User";

export default function TopIcons() {
  const t = useT("header");
  const [params, setParams] = useUrlState();
  const showDoubleEarth = useShowDoubleEarth();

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
          if (showDoubleEarth) {
            setParams({
              double: undefined,
            });
          } else {
            setParams({
              double: "true",
            });
          }
        },
        active: showDoubleEarth,
      },
      {
        key: "graticule",
        title: t("graticule"),
        icon: <Icons.Globe className="text-lg" />,
        onClick: () => {
          if (params["graticule"] === "true") {
            setParams({
              graticule: undefined,
            });
          } else {
            setParams({
              graticule: "true",
            });
          }
        },
        active: params["graticule"] === "true",
      },
      {
        key: "login",
        icon: <User className="p-2" />,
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
              "w-8 h-8 rounded-lg text-white flex justify-center items-center cursor-pointer hover:bg-primary/80",
              item.active && "!bg-primary",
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

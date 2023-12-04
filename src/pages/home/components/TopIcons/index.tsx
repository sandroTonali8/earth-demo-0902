import useUrlState from "@ahooksjs/use-url-state";
import clsx from "clsx";
import { type ReactNode, useMemo } from "react";

import Icons from "@/components/Icons";
import { LangSwitcher } from "@/components/LangSwitcher";
import Tooltip from "@/components/Tooltip";
import useShowDoubleEarth from "@/hooks/use-show-double-earth";
import useT from "@/hooks/use-t";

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
          params["double"] == undefined ? (
            <Icons.DoubleBtn className="text-lg m-2" />
          ) : (
            <Icons.DoubleEarth className="text-lg m-2" />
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
        icon: <Icons.Globe className="text-lg m-2" />,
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
        key: "lang",
        icon: <LangSwitcher className="p-2" />,
      },
      {
        key: "setting",
        title: t("setting"),
        icon: <Icons.Setting className="text-lg m-2" />,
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
    <div className="flex absolute top-2.5 right-5 z-10 gap-2.5">
      {IconList.map((item, i) => {
        const Div = (
          <div
            key={item.key}
            className={clsx(
              "w-9 h-9 rounded-full border-white/20 border-[0.5px] bg-component-background text-white flex justify-center items-center cursor-pointer hover:bg-primary/80",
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
        if (!item.title) return Div;
        return (
          <Tooltip key={item.key} content={item.title}>
            {Div}
          </Tooltip>
        );
      })}
    </div>
  );
}

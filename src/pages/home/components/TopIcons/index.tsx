import useUrlState from "@ahooksjs/use-url-state";
import clsx from "clsx";
import { type ReactNode, useMemo } from "react";

import Icons from "@/components/Icons";
import { LangSwitcher } from "@/components/LangSwitcher";

export default function TopIcons() {
  const [params, setParams] = useUrlState();

  const IconList = useMemo(() => {
    return [
      {
        key: "double",
        icon: <Icons.DoubleEarth className="text-lg m-2" />,
        onClick: () => {
          if (params["double"] == "false") {
            setParams({
              double: undefined,
            });
          } else {
            setParams({
              double: "false",
            });
          }
        },
        active: params["double"] == undefined,
      },
      {
        key: "lang",
        icon: <LangSwitcher className="p-2" />,
      },
      {
        key: "setting",
        icon: <Icons.Setting className="text-lg m-2" />,
      },
    ] as {
      key: string;
      icon: ReactNode;
      name?: string;
      onClick?: () => void;
      active?: boolean;
    }[];
  }, [params]);

  return (
    <div className="flex absolute top-2.5 right-5 z-10 gap-2.5">
      {IconList.map((item) => (
        <div
          key={item.key}
          className={clsx(
            "rounded-[20px] border-white/20 border-[0.5px] bg-component-background flex justify-center items-center cursor-pointer hover:bg-primary/80",
            item.active && "!bg-primary",
          )}
          onClick={item.onClick}
        >
          {item.icon}
          {!!item.name && (
            <span className="text-sm text-white mr-2">{item.name}</span>
          )}
        </div>
      ))}
    </div>
  );
}

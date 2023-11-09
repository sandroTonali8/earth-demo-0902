import useUrlState from "@ahooksjs/use-url-state";

import Icons from "@/components/Icons";
import { LangSwitcher } from "@/components/LangSwitcher";
import useT from "@/hooks/use-t";

import type { ReactNode } from "react";

export default function TopIcons() {
  const t = useT("header");
  const [params, setParams] = useUrlState();

  const IconList: {
    key: string;
    icon: ReactNode;
    name?: string;
    onClick?: () => void;
  }[] = [
    {
      key: "double",
      icon: <Icons.DoubleEarth className="text-lg m-2" />,
      onClick: () => {
        if (params["double"] == "true") {
          setParams({
            double: undefined,
          });
        } else {
          setParams({
            double: true,
          });
        }
      },
    },
    {
      key: "search",
      icon: <Icons.Search className="text-lg m-2" />,
    },
    {
      key: "lang",
      icon: <LangSwitcher className="p-2" />,
    },
    {
      key: "setting",
      icon: <Icons.Setting className="text-lg m-2" />,
    },
    {
      name: t("login"),
      key: "user",
      icon: <Icons.User className="text-lg m-2" />,
    },
  ];

  return (
    <div className="flex absolute top-2.5 right-5 z-10 gap-2.5">
      {IconList.map((item) => (
        <div
          key={item.key}
          className="rounded-[20px] border-white/20 border-[0.5px] bg-component-background flex justify-center items-center cursor-pointer hover:bg-primary"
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

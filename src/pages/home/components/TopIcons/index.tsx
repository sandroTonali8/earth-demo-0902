import { useAtom } from "jotai";
import { useEffect } from "react";

import Icons from "@/components/Icons";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { localeAtom } from "@/globals/locale";
import useT from "@/hooks/use-t";

export default function TopIcons() {
  const [locale, setLocale] = useAtom(localeAtom);
  const t = useT("header");

  useEffect(() => {}, []);
  const IconList = [
    {
      key: "Search",
      icon: <Icons.Search className="text-lg" />,
    },
    {
      key: "Earth",
      icon: (
        <Popover>
          <PopoverTrigger className="h-5">
            <Icons.Earth className="text-lg" />
          </PopoverTrigger>
          <PopoverContent className="w-auto flex flex-col px-0 py-1 mt-2">
            <label
              className={
                "p-1.5 text-sm text-[#000000d9] text-center hover:bg-[#f5f5f5] cursor-pointer " +
                (locale == "en-US" ? "text-[#fc4c02] bg-[#fff1e6]" : "")
              }
              onClick={() => setLocale("en-US")}
            >
              English
            </label>
            <label
              className={
                "p-1.5 text-sm text-[#000000d9] text-center hover:bg-[#f5f5f5] cursor-pointer " +
                (locale == "zh-CN" ? "text-[#fc4c02] bg-[#fff1e6]" : "")
              }
              onClick={() => setLocale("zh-CN")}
            >
              简体中文
            </label>
          </PopoverContent>
        </Popover>
      ),
    },
    {
      key: "Set",
      icon: <Icons.Set className="text-lg" />,
    },
    {
      name: "登录",
      key: "User",
      icon: <Icons.User className="text-lg" />,
    },
  ];

  return (
    <div className="flex absolute top-2.5 right-2.5 z-10">
      {IconList.map((item) => (
        <div
          key={item.key}
          className="mr-2.5 p-2.5 rounded-[20px] border-[#ffffff33] border-[0.5px] bg-[#142428cc] flex justify-center items-center cursor-pointer hover:bg-primary"
        >
          {item.icon}
          {item.name ? (
            <span className="text-sm text-[#ffffffcc] ml-1.5">
              {t("login")}
            </span>
          ) : (
            ""
          )}
        </div>
      ))}
    </div>
  );
}

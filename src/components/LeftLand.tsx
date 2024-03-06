import clsx from "clsx";
import { useEffect, useMemo, useState } from "react";

import { LangSwitcher } from "@/components/LangSwitcher";
import SubjectTool from "@/components/SubjectTool";
import { cn } from "@/utils/shadcn";

import Icons from "./Icons";
import User from "./User";

export default function LeftLand() {
  type TabType = "discipline" | "cases" | "account" | "";
  const [tabKey, setTabKey] = useState<TabType>("");

  const onChangeTab = (key: string) => {
    if (["language", "account"].includes(key)) {
      return;
    }
    if (tabKey === key) {
      setTabKey("");
      return;
    }
    setTabKey(key);
  };

  const goDdeIndex = () => {
    const hostName = window.location.hostname;
    window.open(
      hostName.includes("us")
        ? "https://us.deep-time.org/"
        : "https://deep-time.org/",
    );
  };
  const Tabs = [
    {
      name: "Cases",
      key: "cases",
      icon: <Icons.Cases className="text-lg colorSvg" />,
    },
    {
      name: "Discipline",
      key: "discipline",
      icon: <Icons.Book className="text-lg colorSvg" />,
    },
    {
      name: "",
      key: "account",
      icon: <User />,
    },

    {
      name: "Language",
      key: "language",
      icon: <LangSwitcher className="p-2" />,
      position: "bottom",
    },
  ];

  return (
    <div className={clsx(`h-full flex z-10`)}>
      <div
        className={cn(
          "flex flex-col pt-4 h-full w-[3.75rem] z-10 bg-[#2D3E48] border-r border-[#384A54]",
        )}
      >
        <div className="pb-3">
          <Icons.Logo_s
            className="cursor-pointer w-full"
            onClick={goDdeIndex}
          />
        </div>
        {Tabs.map((item) => {
          return (
            <div
              key={item.key}
              className={cn(
                "cursor-pointer w-[3.75rem] flex flex-col justify-center items-center h-[3.375rem] text-white/70 hover:text-[#F05A28] hover:font-medium",
                tabKey === item.key
                  ? "bg-[#384A54] text-[#F05A28] font-medium"
                  : "",
                item.position ? "absolute bottom-3.5" : "",
              )}
              onClick={() => onChangeTab(item.key)}
            >
              {item.icon}
              {item.name ? (
                <span className="text-xs transition-all duration-100 ease-in-out">
                  {item.name}
                </span>
              ) : (
                ""
              )}
            </div>
          );
        })}
      </div>
      {/* <div className={cn("transition-all duration-200 ease-in-out h-full w-0",
        tabKey ? "w-auto" : "w-0"
      )}> */}
      <SubjectTool tabKey={tabKey} />
      {/* </div> */}
    </div>
  );
}

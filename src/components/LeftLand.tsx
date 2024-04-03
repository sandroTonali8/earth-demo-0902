import clsx from "clsx";
import { useAtom } from "jotai";
import { useState } from "react";

import { LangSwitcher } from "@/components/LangSwitcher";
import SubjectTool from "@/components/SubjectTool";
import { reporterAtom } from "@/globals/reporter";
import useT from "@/hooks/use-t";
import { cn } from "@/utils/shadcn";

import Icons from "./Icons";

export default function LeftLand() {
  type TabType = "discipline" | "cases" | "account" | "";
  const [tabKey, setTabKey] = useState<TabType>("");
  const [reporter] = useAtom(reporterAtom);

  const t = useT("leftTabs");

  const onChangeTab = (key: string) => {
    if (["language"].includes(key)) {
      return;
    }
    if (tabKey === key) {
      setTabKey("");
      return;
    }
    setTabKey(key);
    reporter?.sendClkEvent("clk", "EarthExplorer_subjectTree_tab", {
      tab: key,
    });
  };

  const goDdeIndex = () => {
    const hostName = window.location.hostname;
    const url = hostName.includes("us")
      ? "https://us.deep-time.org/"
      : "https://deep-time.org/";
    reporter?.sendClkEvent("clk", "EarthExplorer_subjectTree_logo", {
      targetUrl: url,
    });
    window.open(url);
  };
  const Tabs = [
    {
      name: t("scenarios"),
      key: "scenarios",
      icon: <Icons.Cases className="text-lg colorSvg" />,
    },
    {
      name: t("discipline"),
      key: "discipline",
      icon: <Icons.Book className="text-lg colorSvg" />,
    },
    {
      name: t("cases"),
      key: "cases",
      icon: <Icons.Cases className="text-lg colorSvg" />,
    },
    {
      name: t("account"),
      key: "account",
      icon: <Icons.User className="text-lg colorSvg" />,
    },

    {
      name: t("language"),
      key: "language",
      icon: <LangSwitcher className="p-2" />,
      position: "bottom",
    },
  ];

  return (
    <div className={clsx(`h-full flex z-10`)}>
      <div
        className={cn(
          "flex flex-col pt-5 h-full w-[3.75rem] z-10 bg-[#2D3E48] border-r border-[#384A54]",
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
      <SubjectTool tabKey={tabKey} />
    </div>
  );
}

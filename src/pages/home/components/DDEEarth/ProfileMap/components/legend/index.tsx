import Icon, { IconChevronDown } from "@douyinfe/semi-icons";
import { Button } from "@douyinfe/semi-ui";
import { useState } from "react";

import useT from "@/hooks/use-t";
import { cn } from "@/utils/shadcn";

import style from "./index.module.scss";

export default function Legend() {
  const t = useT("map.ProfileMap");

  const arr1 = [
    {
      name: "Plain",
      color: "#009F00",
    },
    {
      name: "Hills",
      color: "#F1F274",
    },
    {
      name: "Small undulating mountains",
      color: "#9F3421",
    },
    {
      name: "Great undulating mountains",
      color: "#670011",
    },
    {
      name: "Karst",
      color: "#FFF",
    },
  ];
  const arr2 = [
    {
      name: "River Erosion",
      color: "#5F940A",
    },
    {
      name: "Proluvial",
      color: "#03616C",
    },
    {
      name: "Glacier",
      color: "#F8EB17",
    },
  ];
  const arr3 = [
    {
      name: "Archean",
      color: "#D4347E",
    },
    {
      name: "Lower Devonian",
      color: "#D7AE5C",
    },
    {
      name: "Phanerozoic",
      color: "#ADD7DC",
    },
    {
      name: "Middle Devonian",
      color: "#E6C975",
    },
    {
      name: "Silurian",
      color: "#BFDFB9",
    },
  ];
  const arr4 = [
    {
      name: "Eonothem",
      color: "#206CCF",
    },
    {
      name: "Erathem",
      color: "#F1F274",
    },
    {
      name: "Series",
      color: "#D91AD9",
    },
  ];
  const [isOpen, setOpen] = useState(false);
  const changeOpen = () => {
    setOpen(!isOpen);
  };

  return (
    <div
      className={
        "min-h-[52px] w-[720px] bg-[#2A383C] rounded-sm px-2.5 py-1.5 pb-0 absolute top-2.5 left-2.5 transition-all z-10 " +
        style.legendBox
      }
    >
      <Button
        theme="solid"
        iconPosition="right"
        onClick={() => changeOpen()}
        className="absolute !w-auto h-[26px] px-2 py-1 text-[#C6CACA] text-xs top-3 right-2.5 bg-[#414D50] flex items-center cursor-pointer"
        type="tertiary"
        icon={
          <IconChevronDown
            className={`${isOpen ? "rotate-180" : ""} transition-all`}
          />
        }
      >
        {t(isOpen ? "retract" : "All") + t("legend")}
      </Button>
      <div className="w-[600px] flex">
        {isOpen ? (
          <div className="text-xs min-w-[80px] flex flex-col">
            <label className="text-[#D4D7D8] mb-1">{t("landforms")}</label>
            <span className="text-[#90979A]">GBLU</span>
          </div>
        ) : (
          <div className="text-[#D4D7D8] text-xs mr-2">
            {t("landforms")}(GBLU)
          </div>
        )}
        <div className="flex flex-wrap">
          {arr1.concat(isOpen ? arr2 : []).map((item, i) => (
            <div className="flex items-center mr-2.5 mb-2.5">
              <span
                className={cn("block w-2.5 h-0.5  mr-1")}
                style={{ backgroundColor: item.color }}
              ></span>
              <label className="text-[#BFC3C4] text-xs whitespace-nowrap">
                {item.name}
              </label>
            </div>
          ))}
        </div>
      </div>
      <div className="w-[600px] flex">
        {isOpen ? (
          <div className="text-xs min-w-[80px] flex flex-col">
            <label className="text-[#D4D7D8] mb-1">{t("years")}</label>
            <span className="text-[#90979A]">1:5M{t("geologicmMap")}</span>
          </div>
        ) : (
          <div className="text-[#D4D7D8] text-xs mr-2 whitespace-nowrap">
            {t("years")}(1:5M{t("geologicmMap")})
          </div>
        )}

        <div className="flex flex-wrap">
          {arr3.concat(isOpen ? arr4 : []).map((item, i) => (
            <div className="flex items-center mr-2.5 mb-2.5">
              <span
                className={`block w-2 h-2 mr-1`}
                style={{ backgroundColor: item.color }}
              ></span>
              <label className="text-[#BFC3C4] text-xs whitespace-nowrap">
                {item.name}
              </label>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

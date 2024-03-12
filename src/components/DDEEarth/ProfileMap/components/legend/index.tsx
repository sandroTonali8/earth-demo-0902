import Icon, { IconChevronDown } from "@douyinfe/semi-icons";
import { Button } from "@douyinfe/semi-ui";
import { useEffect, useState } from "react";

import useT from "@/hooks/use-t";
import { cn } from "@/utils/shadcn";

import style from "./index.module.scss";

import type { PropsWithChildren } from "react";

export interface LegendProps {
  LandformList: {
    type: string;
    color: string;
  }[];
  LithologyList: {
    type: string;
    color: string;
  }[];
}

export default function Legend({
  LandformList,
  LithologyList,
}: PropsWithChildren<LegendProps>) {
  const t = useT("map.ProfileMap");

  const [landList1, setLandList1] = useState([
    {
      type: "Plain",
      color: "#009F00",
    },
    {
      type: "Hills",
      color: "#F1F274",
    },
    {
      type: "Small undulating mountains",
      color: "#9F3421",
    },
    {
      type: "Great undulating mountains",
      color: "#670011",
    },
    {
      type: "Karst",
      color: "#FFF",
    },
  ]);
  const [landList2, setLandList2] = useState([
    {
      type: "River Erosion",
      color: "#5F940A",
    },
    {
      type: "Proluvial",
      color: "#03616C",
    },
    {
      type: "Glacier",
      color: "#F8EB17",
    },
  ]);

  const [lithList1, setLithList1] = useState([
    {
      type: "Archean",
      color: "#D4347E",
    },
    {
      type: "Lower Devonian",
      color: "#D7AE5C",
    },
    {
      type: "Phanerozoic",
      color: "#ADD7DC",
    },
    {
      type: "Middle Devonian",
      color: "#E6C975",
    },
  ]);
  const [lithList2, setLithList2] = useState([
    {
      type: "Silurian",
      color: "#BFDFB9",
    },
    {
      type: "Eonothem",
      color: "#206CCF",
    },
    {
      type: "Erathem",
      color: "#F1F274",
    },
    {
      type: "Series",
      color: "#D91AD9",
    },
  ]);

  useEffect(() => {
    setLandList1(LandformList.slice(0, 3));
    setLandList2(LandformList.slice(3));
    setLithList1(LithologyList.slice(0, 5));
    setLithList2(LithologyList.slice(5));
  }, [LandformList, LithologyList]);

  const [isOpen, setOpen] = useState(false);
  const changeOpen = () => {
    setOpen(!isOpen);
  };

  return (
    <div
      className={cn(
        "w-full flex flex-row h-[30px] bg-[#2A383C] pb-0 absolute bottom-0 left-0 z-10 border-t border-[#485C67] transition-all duration-175 ease-in-out",
        style.legendBox,
        isOpen ? "h-auto" : "h-[30px]",
      )}
    >
      <div className="flex w-full">
        <div className="w-[50%] flex border-r border-[#485C67] pt-1.5 pl-2.5">
          {isOpen ? (
            <div className="text-xs flex flex-col mr-3.5">
              <label className="text-white mb-1">{t("landforms")}</label>
              <span className="text-[#90979A]">GBLU</span>
            </div>
          ) : (
            <div className="text-white text-xs  mr-3.5">
              {t("landforms")}(GBLU)
            </div>
          )}
          <div className="flex flex-wrap">
            {landList1.concat(isOpen ? landList2 : []).map((item, i) =>
              item.type ? (
                <div key={i} className="flex items-center mr-2.5 mb-2.5">
                  <span
                    className={cn("block w-2 h-2 mr-1")}
                    style={{ backgroundColor: item.color }}
                  ></span>
                  <label className="text-[#BFC3C4] text-xs whitespace-nowrap">
                    {item.type}
                  </label>
                </div>
              ) : (
                ""
              ),
            )}
          </div>
        </div>
        <div className="w-[50%] flex pt-1.5 pl-2.5">
          {isOpen ? (
            <div className="text-xs flex flex-col mr-3.5">
              <label className="text-white mb-1">{t("Age")}</label>
              <span className="text-[#90979A]">1:5M{t("geologicmMap")}</span>
            </div>
          ) : (
            <div className="text-white text-xs whitespace-nowrap mr-3.5">
              {t("Age")}(1:5M{t("geologicmMap")})
            </div>
          )}

          <div className="flex flex-wrap">
            {lithList1.concat(isOpen ? lithList2 : []).map((item, i) => (
              <div key={i} className="flex items-center mr-2.5 mb-2.5">
                <span
                  className={`block w-2 h-2 mr-1`}
                  style={{ backgroundColor: item.color }}
                ></span>
                <label className="text-[#BFC3C4] text-xs whitespace-nowrap">
                  {item.type}
                </label>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div
        className="w-[118px] h-[30px] flex items-center pt-1 justify-between pr-1.5 pl-1 border-l border-[#485C67] cursor-pointer"
        onClick={() => changeOpen()}
      >
        <span className="text-[#C6CACA] text-xs">
          {t(isOpen ? "retract" : "All") + "  " + t("legend")}
        </span>
        <IconChevronDown
          className={cn(
            `${isOpen ? "rotate-180 " : " "} transition-all `,
            "text-[#fff]/50",
          )}
        />
      </div>
    </div>
  );
}

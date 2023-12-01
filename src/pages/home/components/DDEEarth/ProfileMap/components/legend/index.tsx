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
    setLithList1(LithologyList.slice(0, 4));
    setLithList2(LithologyList.slice(4));
  }, [LandformList, LithologyList]);

  const [isOpen, setOpen] = useState(false);
  const changeOpen = () => {
    setOpen(!isOpen);
  };

  return (
    <div
      className={
        "min-h-[3.25rem] w-[45rem] bg-[#2A383C] rounded-sm px-2.5 py-1.5 pb-0 absolute top-2.5 left-2.5 transition-all z-10 " +
        style.legendBox
      }
    >
      <Button
        theme="solid"
        iconPosition="right"
        onClick={() => changeOpen()}
        className="absolute !w-auto h-[1.625rem] px-2 py-1 text-[#C6CACA] text-xs top-3 right-2.5 bg-[#414D50] flex items-center cursor-pointer"
        type="tertiary"
        icon={
          <IconChevronDown
            className={`${isOpen ? "rotate-180" : ""} transition-all`}
          />
        }
      >
        {t(isOpen ? "retract" : "All") + "  " + t("legend")}
      </Button>
      <div className="w-[37.5rem] flex">
        {isOpen ? (
          <div className="text-xs min-w-[5.75rem] flex flex-col">
            <label className="text-[#D4D7D8] mb-1">{t("landforms")}</label>
            <span className="text-[#90979A]">GBLU</span>
          </div>
        ) : (
          <div className="text-[#D4D7D8] text-xs mr-2">
            {t("landforms")}(GBLU)
          </div>
        )}
        <div className="flex flex-wrap">
          {landList1.concat(isOpen ? landList2 : []).map((item, i) =>
            item.type ? (
              <div key={i} className="flex items-center mr-2.5 mb-2.5">
                <span
                  className={cn("block w-2.5 h-1.5 mr-1")}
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
      <div className="w-[37.5rem] flex">
        {isOpen ? (
          <div className="text-xs min-w-[5.75rem] flex flex-col">
            <label className="text-[#D4D7D8] mb-1">{t("lithology")}</label>
            <span className="text-[#90979A]">1:5M{t("geologicmMap")}</span>
          </div>
        ) : (
          <div className="text-[#D4D7D8] text-xs mr-2 whitespace-nowrap">
            {t("lithology")}(1:5M{t("geologicmMap")})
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
  );
}

import Icon, { IconChevronDown } from "@douyinfe/semi-icons";
import { Button } from "@douyinfe/semi-ui";
import { useState } from "react";

import useT from "@/hooks/use-t";

import style from "./index.module.scss";

export default function Legend() {
  const t = useT("map.ProfileMap");

  const arr1 = [
    {
      name: "平原",
      color: "#009F00",
    },
    {
      name: "丘陵",
      color: "#F1F274",
    },
    {
      name: "小起伏山地",
      color: "#9F3421",
    },
    {
      name: "大起伏山地",
      color: "#670011",
    },
    {
      name: "极大起伏山地",
      color: "#FFF",
    },
    {
      name: "丘陵",
      color: "#F1F274",
    },
  ];

  const arr2 = [
    {
      name: "平原",
      color: "#009F00",
    },
    {
      name: "丘陵",
      color: "#F1F274",
    },
    {
      name: "小起伏山地",
      color: "#9F3421",
    },
    {
      name: "大起伏山地",
      color: "#670011",
    },
    {
      name: "极大起伏山地",
      color: "#FFF",
    },
    {
      name: "丘陵",
      color: "#F1F274",
    },
  ];

  const arr3 = [
    {
      name: "Archean",
      color: "#D4347E",
    },
    {
      name: "Lower Devonian",
      color: "#F1F274",
    },
    {
      name: "Phanerozoic",
      color: "#9F3421",
    },
    {
      name: "Middle Devonian",
      color: "#670011",
    },
    {
      name: "Silurian",
      color: "#FFF",
    },
  ];
  const arr4 = [
    {
      name: "Archean",
      color: "#D4347E",
    },
    {
      name: "Lower Devonian",
      color: "#F1F274",
    },
    {
      name: "Phanerozoic",
      color: "#9F3421",
    },
    {
      name: "Middle Devonian",
      color: "#670011",
    },
    {
      name: "Silurian",
      color: "#FFF",
    },
  ];

  const [isOpen, setOpen] = useState(false);
  const changeOpen = () => {
    setOpen(!isOpen);
  };

  return (
    <div
      className={
        "min-h-[52px] w-[720px] bg-[#2A383C] rounded-sm px-2.5 py-1.5 pb-0 absolute z-10 top-2.5 left-2.5 transition-all " +
        style.legendBox
      }
    >
      <Button
        theme="solid"
        iconPosition="right"
        onClick={() => changeOpen()}
        className="absolute w-[86px] h-[26px] px-2 py-1 text-[#C6CACA] text-xs top-3 right-2.5 bg-[#414D50] flex items-center cursor-pointer"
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
              <span className={`block w-2.5 h-0.5 bg-[#009F00] mr-1`}></span>
              <label className="text-[#BFC3C4] text-xs">{item.name}</label>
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
          <div className="text-[#D4D7D8] text-xs mr-2">
            {t("years")}(1:5M{t("geologicmMap")})
          </div>
        )}

        <div className="flex flex-wrap">
          {arr3.concat(isOpen ? arr4 : []).map((item, i) => (
            <div className="flex items-center mr-2.5 mb-2.5">
              <span className={`block w-2 h-2 bg-[#D4347E] mr-1`}></span>
              <label className="text-[#BFC3C4] text-xs">{item.name}</label>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

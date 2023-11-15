import Icon, { IconChevronDown } from "@douyinfe/semi-icons";

import style from "./index.module.scss";

export default function Legend() {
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

  return (
    <div className="min-h-[52px] w-full bg-[#2A383C] rounded-sm px-2.5 py-1.5 relative">
      <div className="absolute w-[86px] h-[26px] px-2 py-1 text-[#C6CACA] text-xs top-3 right-2.5 bg-[#414D50] flex items-center cursor-pointer">
        全部图例 <IconChevronDown />
      </div>
      <div className="w-[600px] flex mb-1.5">
        <div className="text-[#D4D7D8] text-xs mr-2">地貌（GBLU）</div>
        <div className="flex">
          {arr1.map((item, i) => (
            <div className="flex items-center mr-2.5">
              <span className={`block w-2.5 h-0.5 bg-[#009F00] mr-1`}></span>
              <label className="text-[#BFC3C4] text-xs">{item.name}</label>
            </div>
          ))}
        </div>
      </div>
      <div className="w-[600px] flex">
        <div className="text-[#D4D7D8] text-xs mr-2">年代（1:5M地质图）</div>
        <div className="flex">
          {arr2.map((item, i) => (
            <div className="flex items-center mr-2.5">
              <span className={`block w-2 h-2 bg-[#D4347E] mr-1`}></span>
              <label className="text-[#BFC3C4] text-xs">{item.name}</label>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

import { type ReactNode, useMemo } from "react";

import useT from "@/hooks/use-t";

import style from "./index.module.scss";

export default function Cards() {
  const t = useT("map.ProfileMap");

  const cardList = [
    {
      name: t("terrain"),
      className: style.card_1,
    },
    {
      name: t("landforms"),
      className: style.card_2,
    },
    {
      name: t("lithology"),
      className: style.card_3,
    },
    {
      name: t("years"),
      className: style.card_4,
    },
    {
      name: t("sediment"),
      className: style.card_5,
    },
    {
      name: t("magmaticRock"),
      className: style.card_6,
    },
    {
      name: t("crustalThickness"),
      className: style.card_7,
    },
    {
      name: t("gravity"),
      className: style.card_8,
    },
    {
      name: t("hydrogeololgy"),
      className: style.card_9,
    },
  ];

  return (
    <div className="flex flex-col h-[310px] relative bg-[#3F4B4F] justify-center overflow-hidden">
      <div className={`absolute w-full h-full ${style.cardBox}`}></div>
      <div className="h-[500px] w-[500px] absolute rounded-[50%] bg-[#3F4B4F] z-1 left-[-132%]"></div>
      <div className="h-[500px] w-[500px] absolute rounded-[50%] bg-[#3F4B4F] z-1 right-[-132%]"></div>
      {cardList.map((item, i) => (
        <div key={i} className="flex justify-center">
          <div
            className={style.cardModel + " " + `${item.className}`}
            key={i}
          ></div>
          <span
            className={`text-sm text-white z-10 text-center mt-[6px] cursor-pointer ${
              !i ? "!mt-[45px]" : ""
            }`}
          >
            {item.name}
          </span>
        </div>
      ))}
    </div>
  );
}

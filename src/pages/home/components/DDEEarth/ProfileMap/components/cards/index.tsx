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
    <div className="flex flex-col h-full pt-14 pb-4 relative bg-[#3F4B4F] justify-center overflow-hidden">
      {cardList.map((item, i) => (
        <div
          key={item.name}
          className="flex flex-1 items-center justify-center align-middle"
        >
          <div className={style.cardModel + " " + `${item.className}`}></div>
          <span
            className={`text-sm text-white z-10 text-center cursor-pointer select-none`}
          >
            {item.name}
          </span>
        </div>
      ))}
    </div>
  );
}

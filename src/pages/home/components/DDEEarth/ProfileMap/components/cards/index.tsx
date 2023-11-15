import { type ReactNode, useMemo } from "react";

import style from "./index.module.scss";

export default function Cards() {
  const cardList = [
    {
      name: "地形",
      className: style.card_1,
    },
    {
      name: "地貌",
      className: style.card_2,
    },
    {
      name: "岩性",
      className: style.card_3,
    },
    {
      name: "年代",
      className: style.card_4,
    },
    {
      name: "沉积物",
      className: style.card_5,
    },
    {
      name: "岩浆岩",
      className: style.card_6,
    },
    {
      name: "地壳厚度",
      className: style.card_7,
    },
    {
      name: "重力",
      className: style.card_8,
    },
    {
      name: "水文地质",
      color: "#A1151E;",
      className: style.card_9,
    },
  ];

  return (
    <div className="flex flex-col h-[310px] relative bg-[#3F4B4F] justify-center overflow-hidden">
      <div className={`absolute w-full h-full ${style.cardBox}`}></div>
      <div className="h-[500px] w-[500px] absolute rounded-[50%] bg-[#3F4B4F] z-1 left-[-132%]"></div>
      <div className="h-[500px] w-[500px] absolute rounded-[50%] bg-[#3F4B4F] z-1 right-[-132%]"></div>
      {cardList.map((item, i) => (
        <>
          <div
            className={
              style.cardModel + " " + `bg-[${item.color}]  ${item.className}`
            }
          ></div>
          <span
            className={`text-sm text-white z-10 text-center mt-[6px] cursor-pointer ${
              !i ? "mt-[48px]" : ""
            }`}
          >
            {item.name}
          </span>
        </>
      ))}
    </div>
  );
}

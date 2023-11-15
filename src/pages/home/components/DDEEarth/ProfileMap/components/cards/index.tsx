import { type ReactNode, useMemo } from "react";

import style from "./index.module.scss";

export default function Cards() {
  const cardList = [
    {
      name: "地形",
      color: "rgba(247, 186, 30, 0.60);",
    },
    {
      name: "地貌",
      color: "rgba(207, 175, 15, 0.60);",
    },
    {
      name: "岩性",
      color: "rgba(126, 183, 18, 0.60);",
    },
    {
      name: "年代",
      color: "rgba(0, 154, 41, 0.60);",
    },
    {
      name: "沉积物",
      color: "rgba(13, 165, 170, 0.60);",
    },
    {
      name: "岩浆岩",
      color: "rgba(32, 108, 207, 0.60);",
    },
    {
      name: "地壳厚度",
      color: "rgba(14, 66, 210, 0.60);",
    },
    {
      name: "重力",
      color: "rgba(85, 29, 176, 0.60);",
    },
    {
      name: "水文地质",
      color: "#A1151E;",
    },
  ];

  return (
    <div className="flex flex-col">
      <div className={style.cardModel}></div>
    </div>
  );
}

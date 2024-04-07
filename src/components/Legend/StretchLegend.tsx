import classNames from "classnames";
import { useMemo } from "react";

import style from "./index.module.scss";

import { PreviewCogStyle } from "../COGCustomStyle";

import type { Layer } from "@/typings/layer";

interface StretchLegendDescProps {
  height: number;
  value: {
    stop: number;
    desc?: string;
  }[];
  range: {
    min: number;
    max: number;
  };
}
const StretchLegendDesc: React.FC<StretchLegendDescProps> = ({
  height,
  value,
  range,
}) => {
  const fontSize = 12;
  return (
    <>
      {value.map((item) => {
        if (!item.desc || item.desc === "") return null;
        const bottom =
          ((item.stop - range.min) / (range.max - range.min)) * height;
        return (
          <span
            key={item.stop + item.desc}
            className={style.stopDesc}
            style={{
              bottom,
              fontSize,
              lineHeight: fontSize + "px",
            }}
          >
            {item.desc}
          </span>
        );
      })}
    </>
  );
};

interface StretchLegendProps {
  colorBar?: Layer.ColorBarLegend["paint"];
  image?: string;
  cogStyleName?: string;
  desc?: {
    min: string | number;
    max: string | number;
  };
  style?: React.CSSProperties;
}

const StretchLegend: React.FC<StretchLegendProps> = (props) => {
  const { colorBar, image, cogStyleName, desc, style: userStyle } = props;
  const Height = useMemo(() => {
    const descNum =
      colorBar?.colors.filter((item) => item[2] && item[2] !== "").length ?? 0;
    return 60 + descNum * 20;
  }, [colorBar]);

  return (
    <div
      className={classNames(style.stretchLegend, style.legendContent)}
      style={{
        ...userStyle,
        height: Height,
      }}
    >
      {colorBar ? (
        <PreviewCogStyle
          value={colorBar.colors.map((item) => ({
            stop: item[0],
            color: item[1],
          }))}
          type={colorBar.type}
          range={{
            min: colorBar.min,
            max: colorBar.max,
          }}
          className={style.cogStyle}
          style={{
            width: Height,
            left: 10 - Height / 2,
          }}
        />
      ) : image ? (
        <img className={style.cogStyle} src={image} />
      ) : null}
      <div className={style.valueDesc}>
        {colorBar && (
          <StretchLegendDesc
            value={colorBar.colors.map((item) => ({
              stop: item[0],
              desc: item[2],
            }))}
            range={{
              min: colorBar.min,
              max: colorBar.max,
            }}
            height={Height}
          />
        )}
        {desc && (
          <>
            <div className={style.stopDesc}>
              {typeof desc.max === "number" ? desc.max.toFixed(2) : desc.max}
            </div>
            <div className={style.minValue}>
              {typeof desc.min === "number" ? desc.min.toFixed(2) : desc.min}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default StretchLegend;

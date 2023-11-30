import classNames from "classnames";
import { useMemo } from "react";

import style from "./index.module.scss";

export type COGCustomStyleValue = {
  name?: string;
  colorMapId?: string;
  type: "discrete" | "continuous";
  colors: {
    stop: number;
    color: string;
    desc?: string;
  }[];
};

interface PreviewCogStyleProps {
  value?: COGCustomStyleValue["colors"];
  type?: COGCustomStyleValue["type"];
  range: {
    min: number;
    max: number;
  };
  style?: React.CSSProperties;
  className?: string;
}
/**
 * cog 色带预览组件
 */
export const PreviewCogStyle = (props: PreviewCogStyleProps) => {
  const { type, value = [], range, style: userStyle, className } = props;

  const SortedValue = useMemo(() => {
    const newVal: COGCustomStyleValue["colors"] = [];
    value.reverse().map((item) => {
      if (!newVal.find((val) => val.stop === item.stop)) newVal.push(item);
    });
    return newVal.sort((a, b) => a.stop - b.stop);
  }, [value]);

  if (type === "continuous") {
    return (
      <div
        className={classNames(style.previewStyle, className)}
        style={{
          backgroundImage: `linear-gradient(to right, ${SortedValue.map(
            (item) =>
              item.color +
              " " +
              ((item.stop - range.min) / (range.max - range.min)) * 100 +
              "%",
          ).join(",")})`,
          ...userStyle,
        }}
      />
    );
  } else
    return (
      <div
        className={classNames(
          style.previewStyle,
          className,
          style.previewDiscreteStyle,
        )}
        style={userStyle}
      >
        {SortedValue.map((item, index) => {
          const width =
            (((SortedValue[index + 1]?.stop ?? range.max) - item.stop) /
              (range.max - range.min)) *
              100 +
            "%";
          return (
            <div
              className={style.colorItem}
              key={item.stop}
              style={{ backgroundColor: item.color, width }}
            />
          );
        })}
      </div>
    );
};

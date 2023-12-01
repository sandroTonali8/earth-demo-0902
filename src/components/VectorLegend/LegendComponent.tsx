import { Layer } from "@/typings/layer";

import styles from "./index.module.scss";

import { SectionTranslate, ValueTranslate } from "./Expression";

import type { CustomStyle } from "cesium-extends";
import type { CSSProperties, FunctionComponent, ReactNode } from "react";

export const LegendItem = (props: {
  legend: ReactNode;
  desc: string | number | [number, number];
  style?: CSSProperties;
}) => {
  const { legend, desc, style } = props;

  return (
    <div className={styles["legend-item"]} style={style}>
      <div className={styles["legend-symbol"]}>{legend}</div>
      <div className={styles["legend-desc"]}>
        {Array.isArray(desc)
          ? desc
              .map((item) =>
                typeof item === "number" ? item.toFixed(2) : item,
              )
              .join("~")
          : desc}
      </div>
    </div>
  );
};

type Style2ColoredLegendProps<T = Record<string, any>> = {
  type?: any;
  Component: FunctionComponent<{
    paint: T;
    [key: string]: any;
  }>;
  comProps?: Record<string, any>;
  colorField: string;
  custom?: CustomStyle;
  paint: T;
  layerName: string;
};

export const Style2ColoredLegend = (props: Style2ColoredLegendProps) => {
  const { type, paint, Component, comProps, colorField, custom, layerName } =
    props;
  if (type === "section") {
    return (
      <>
        {SectionTranslate(paint[colorField] as any)?.map((item, index) => (
          <LegendItem
            key={item.label + index.toString()}
            legend={
              <Component
                {...comProps}
                paint={{ ...paint, [colorField]: item.value }}
              />
            }
            desc={item.label}
          />
        ))}
      </>
    );
  }
  if (type === "value") {
    return (
      <>
        {ValueTranslate(paint[colorField] as any)?.map((item, index) => (
          <LegendItem
            key={item.label + index.toString()}
            legend={
              <Component
                {...comProps}
                paint={{ ...paint, [colorField]: item.value }}
              />
            }
            desc={item.label}
          />
        ))}
      </>
    );
  }

  if (custom?.length) {
    return (
      <>
        {custom.map((item, index) => (
          <LegendItem
            key={item.label + index.toString()}
            legend={
              <Component
                {...comProps}
                paint={{ ...paint, [colorField]: item.value }}
              />
            }
            desc={item.label}
          />
        ))}
      </>
    );
  }

  return (
    <LegendItem
      key={layerName}
      legend={<Component {...comProps} paint={paint} />}
      desc={layerName}
    />
  );
};

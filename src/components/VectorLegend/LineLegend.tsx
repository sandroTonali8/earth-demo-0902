import { cn } from "@/utils/shadcn";

import style from "./index.module.scss";

import { MapColorChange } from "./ColorChange";

import type { MapColor } from "./ColorChange";

type LineLegendProps = {
  paint: {
    "line-color"?: MapColor;
    "line-width"?: number;
    "line-dasharray"?: number | number[];
    "line-opacity"?: number;
  };
};
const LineLegend = (props: LineLegendProps) => {
  const { paint } = props;
  const color = MapColorChange(paint?.["line-color"], undefined);
  let lineWidth = paint?.["line-width"];
  lineWidth = typeof lineWidth === "number" ? lineWidth : 2;

  const lineDash = paint?.["line-dasharray"];
  let dash = (typeof lineDash === "number"
    ? [10 - lineDash, lineDash]
    : lineDash) ?? [10, 0];
  const dashLength = dash.reduce((a, b) => a + b);
  dash = dash.map((item) => (item / dashLength) * 10);

  if (!color) return null;

  return (
    <div
      className={cn(style["legend-icon"])}
      style={{
        width: 40,
        height: lineWidth,
        display: "flex",
      }}
    >
      {[1, 2, 3, 4].map((i) => {
        return (
          <div key={i} style={{ display: "flex" }}>
            {dash.map((width, index) => {
              if (index % 2 === 1) {
                return (
                  <div
                    key={i + index.toString()}
                    className="dash"
                    style={{
                      width,
                      backgroundColor: "transparent",
                      height: "100%",
                    }}
                  />
                );
              } else {
                return (
                  <div
                    key={i + index.toString()}
                    className="solid"
                    style={{
                      width,
                      backgroundColor: color,
                      height: "100%",
                    }}
                  />
                );
              }
            })}
          </div>
        );
      })}
    </div>
  );
};
export default LineLegend;

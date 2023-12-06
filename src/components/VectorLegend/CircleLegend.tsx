import { cn } from "@/utils/shadcn";

import style from "./index.module.scss";

import { MapColorChange } from "./ColorChange";

import type { MapColor } from "./ColorChange";

type CircleLegendProps = {
  paint: {
    "circle-color"?: MapColor;
    "circle-radius"?: number;
    "circle-stroke-color"?: MapColor;
    "circle-stroke-width"?: number;
  };
  /** 是否是直径 */
  diameter?: boolean;
};
const CircleLegend = (props: CircleLegendProps) => {
  const { paint, diameter } = props;
  const borderSize = paint?.["circle-stroke-width"] ?? 0;
  const circelRadius = paint?.["circle-radius"];
  const color = MapColorChange(paint?.["circle-color"], undefined);
  const size =
    (circelRadius && !isNaN(circelRadius) ? circelRadius : 5) + borderSize;

  if (!color) return null;

  return (
    <div
      className={cn(style["legend-icon"])}
      style={{
        width: diameter ? size + borderSize : size * 2,
        height: diameter ? size + borderSize : size * 2,
        borderRadius: "50%",
        border: `${borderSize}px solid ${MapColorChange(
          paint?.["circle-stroke-color"],
        )}`,
        backgroundColor: color,
      }}
    />
  );
};
export default CircleLegend;

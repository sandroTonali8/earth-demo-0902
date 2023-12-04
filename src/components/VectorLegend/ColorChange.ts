// @ts-nocheck
import { Color } from "cesium";

import type { RGBColor } from "react-color";

export type MapRGBA = ["rgba", number, number, number, number];
export type MapColor = MapRGBA | string | RGBColor | undefined | Color;

export const MapColorChange = (
  color: MapColor,
  defaultColor: string | undefined = "white",
): string => {
  if (typeof color === "string") return color;
  if (color instanceof Array && color[0] === "rgba") {
    return `rgba(${color[1]}, ${color[2]}, ${color[3]}, ${color[4]})`;
  }
  if (typeof color === "object" && !Array.isArray(color)) {
    if (color.red !== undefined)
      return new Color(
        color.red,
        color.green,
        color.blue,
        color.alpha,
      ).toCssColorString();
    else return `rgba(${color.r}, ${color.g}, ${color.b}, ${color.a})`;
  }
  if (color instanceof Array) {
    return MapColorChange(color[color.length - 1], defaultColor);
  }
  return defaultColor;
};

import { cn } from "@/utils/shadcn";

import style from "./index.module.scss";

import { MapColorChange } from "./ColorChange";

import type { MapColor } from "./ColorChange";

type ImageLegendProps = {
  paint?: {
    "icon-color"?: MapColor;
    "icon-image": string | HTMLCanvasElement;
    "icon-size"?: number;
  };
};
const ImageLegend = (props: ImageLegendProps) => {
  const { paint } = props;
  const image = paint?.["icon-image"];
  const color = paint?.["icon-color"];
  const size = paint?.["icon-size"] ?? 22;

  return (
    <div
      className={cn(style["legend-image"], style["legend-icon"])}
      style={{
        width: size,
        height: size,
        background: "#fff",
      }}
    >
      <img
        style={
          color
            ? {
                filter: `drop-shadow(40px 0 ${MapColorChange(color)})`,
                transform: "translate(-40px, 0)",
              }
            : undefined
        }
        src={image instanceof HTMLCanvasElement ? image.toDataURL() : image}
      />
    </div>
  );
};
export default ImageLegend;

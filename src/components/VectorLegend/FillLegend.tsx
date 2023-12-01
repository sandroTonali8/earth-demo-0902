import { useRequest } from "ahooks";
import { useEffect } from "react";

import { getSpriteJson } from "@/services/mapview/pbf";
import { cn } from "@/utils/shadcn";

import style from "./index.module.scss";

import { MapColorChange } from "./ColorChange";

import type { MapColor } from "./ColorChange";

type FillLegendProps = {
  paint: {
    "fill-color"?: MapColor;
    "fill-outline-color"?: MapColor;
    "fill-outline-width"?: number;
    "fill-pattern"?: string;
    "icon-color"?: string;
  };
  sprite?: string;
};
const FillLegend = (props: FillLegendProps) => {
  const { paint, sprite = "" } = props;
  const color = paint?.["fill-color"];
  const url = sprite.replace("sprite?", "sprite.json?");
  const png = sprite.replace("sprite?", "sprite.png?");
  const image = paint?.["fill-pattern"] ?? "";

  const { run, data: json = {} }: { run: Function; data?: any } = useRequest(
    () => getSpriteJson(url),
    {
      manual: true,
      refreshDeps: [url],
      cacheKey: url,
    },
  );

  useEffect(() => {
    if (sprite) {
      run();
    }
  }, [sprite]);

  return (
    <div
      className={cn(style["legend-icon"], style["legend-image"])}
      style={{
        backgroundColor: MapColorChange(color),
        border: `${paint?.["fill-outline-width"] ?? 1}px solid ${MapColorChange(
          paint?.["fill-outline-color"],
        )}`,
      }}
    >
      <div
        className="icon"
        style={
          image && json[image]
            ? {
                color: MapColorChange(paint?.["icon-color"]),
                width: json[image].width,
                height: json[image].height,
                background: `url(${png}) no-repeat  -${json[image].x}px -${json[image].y}px`,
              }
            : undefined
        }
      />
    </div>
  );
};
export default FillLegend;

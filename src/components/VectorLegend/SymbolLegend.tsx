import { useEffect, useState } from "react";

import SpriteIcon from "@/pages/home/components/DDEEarth/LayerManage/LayerRenderMethod/GeoJsonRenderMethods/renderConfig2Style/SpriteIcon";

import { MapColorChange } from "./ColorChange";

import type { MapColor } from "./ColorChange";

type SymbolLegendProps = {
  sprite: string;
  paint: {
    "icon-color": MapColor;
  };
  layout: {
    "icon-image": string;
    "icon-size": number;
  };
};
const SymbolLegend = (props: SymbolLegendProps) => {
  const { sprite, paint, layout } = props;
  const color = paint?.["icon-color"];
  const size = (layout?.["icon-size"] ?? 1) * 22;
  const image = layout["icon-image"];

  const [SpriteIcons, setSpriteIcons] = useState<SpriteIcon>();

  useEffect(() => {
    const obj = new SpriteIcon({
      url: sprite,
    });
    obj.readyPromise.then(() => setSpriteIcons(obj));
  }, []);

  return (
    <div
      className="legend-image legend-icon"
      style={{
        width: size,
        height: size,
      }}
    >
      <img
        /* style={color ? {
          filter: `drop-shadow(40px 0 ${MapColorChange(color)})`,
          transform: 'translate(-40px, 0)'
        } : undefined} */
        src={SpriteIcons?.getImageByName(image)}
      />
    </div>
  );
};
export default SymbolLegend;

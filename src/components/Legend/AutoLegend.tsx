import "./index.module.scss";

import useT from "@/hooks/use-t";

import type { Layer } from "@/typings/layer";
import type { CSSProperties } from "react";

export interface GeoJsonLegendProps {
  layerItem: Layer.layerManageItem;
  className?: string;
  style?: CSSProperties;
}
const AutoLegend: React.FC<GeoJsonLegendProps> = (props) => {
  const t = useT("map.legend");
  const { layerItem, className, style: userStyle } = props;
  const { imageryProvider } = layerItem.layerObj.instance;

  if (!imageryProvider) {
    return null;
  }

  return (
    <div
      className="h-52 relative py-4 px-12 flex flex-col text-white justify-between"
      style={userStyle}
    >
      <img
        className="w-40  h-7 absolute bottom-0 left-6 -rotate-90 origin-top-left rounded-md"
        src={(
          imageryProvider?.plot.colorScaleImage as HTMLCanvasElement
        )?.toDataURL()}
      />
      <span className="relative left-3">
        {imageryProvider.bands[1].max.toFixed(2)}
      </span>
      <span className="relative left-3 bottom-3">
        {imageryProvider.bands[1].min.toFixed(2)}
      </span>
    </div>
  );
};

export default AutoLegend;

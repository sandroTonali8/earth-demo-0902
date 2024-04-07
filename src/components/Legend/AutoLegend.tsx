import "./index.module.scss";

import useT from "@/hooks/use-t";

import type { Layer } from "@/typings/layer";
import type { CSSProperties } from "react";
import type { TIFFImageryProvider } from "tiff-imagery-provider";

export interface GeoJsonLegendProps {
  layerItem: Layer.layerManageItem;
  className?: string;
  style?: CSSProperties;
}
const AutoLegend: React.FC<GeoJsonLegendProps> = (props) => {
  const t = useT("map.legend");
  const { layerItem, className, style: userStyle } = props;
  const imageryProvider = layerItem.layerObj.instance
    .imageryProvider as TIFFImageryProvider;

  if (!imageryProvider?.plot || imageryProvider.renderOptions.multi) {
    return null;
  }

  return (
    <div
      className="h-32 relative pb-1 px-12 flex flex-col text-white justify-between"
      style={userStyle}
    >
      <img
        className="w-24 h-6 absolute bottom-0 left-6 -rotate-90 origin-top-left rounded"
        src={(
          imageryProvider?.plot.colorScaleImage as HTMLCanvasElement
        )?.toDataURL()}
      />
      <span className="relative left-3">
        {imageryProvider.plot.domain[1].toFixed(2)}
      </span>
      <span className="relative left-3 bottom-3">
        {imageryProvider.plot.domain[0].toFixed(2)}
      </span>
    </div>
  );
};

export default AutoLegend;

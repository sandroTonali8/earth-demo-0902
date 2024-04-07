import "./index.module.scss";

import useT from "@/hooks/use-t";

import type { Layer } from "@/typings/layer";
import type { CSSProperties } from "react";
import type { TIFFImageryProvider } from "tiff-imagery-provider";

export interface TiffLegendProps {
  layerItem: Layer.layerManageItem;
  className?: string;
  style?: CSSProperties;
}
const TiffLegend: React.FC<TiffLegendProps> = (props) => {
  const t = useT("map.legend");
  const { layerItem, className, style: userStyle } = props;
  const imageryProvider = layerItem.layerObj.instance
    .imageryProvider as TIFFImageryProvider;

  if (!imageryProvider?.plot || imageryProvider.renderOptions.multi) {
    return null;
  }

  return (
    <div
      className="h-[90px] relative py-2 px-12 flex flex-col text-white justify-between"
      style={userStyle}
    >
      <img
        className="w-[60px] h-[20px] absolute bottom-0 left-6 -rotate-90 origin-top-left rounded"
        src={(
          imageryProvider?.plot.colorScaleImage as HTMLCanvasElement
        )?.toDataURL()}
      />
      <span className="relative left-2 text-xs">
        {imageryProvider.plot.domain[1].toFixed(2)}
      </span>
      <span className="relative left-2 bottom-3 text-xs">
        {imageryProvider.plot.domain[0].toFixed(2)}
      </span>
    </div>
  );
};

export default TiffLegend;

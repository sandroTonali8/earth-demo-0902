import StretchLegend from "@/components/Legend/StretchLegend";
import CircleLegend from "@/components/VectorLegend/CircleLegend";
import FillLegend from "@/components/VectorLegend/FillLegend";
import ImageLegend from "@/components/VectorLegend/ImageLegend";
import { LegendItem } from "@/components/VectorLegend/LegendComponent";
import LineLegend from "@/components/VectorLegend/LineLegend";

import type { Layer } from "@/typings/layer";

interface LegendItemPreviewProps {
  legend: Layer.CustomLegendItem;
}

const LegendItemPreview: React.FC<LegendItemPreviewProps> = (props) => {
  const { type, paint, desc } = props.legend;

  if (type === "colorBar") {
    return (
      <StretchLegend
        style={{
          margin: "4px 0",
        }}
        colorBar={paint}
        desc={desc}
      />
    );
  }

  return (
    <LegendItem
      style={{
        margin: "6px 4px",
      }}
      legend={
        type === "point" ? (
          <CircleLegend paint={paint} />
        ) : type === "line" ? (
          <LineLegend paint={paint} />
        ) : type === "polygon" ? (
          <FillLegend paint={paint} />
        ) : type === "icon" ? (
          <ImageLegend paint={paint} />
        ) : null
      }
      desc={desc}
    />
  );
};

export default LegendItemPreview;

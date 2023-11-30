// import StretchLegend from "../../Legend/StretchLegend";
// import CircleLegend from "../../VectorLegend/CircleLegend";
// import FillLegend from "../../VectorLegend/FillLegend";
// import ImageLegend from "../../VectorLegend/ImageLegend";
// import { LegendItem } from "../../VectorLegend/LegendComponent";
// import LineLegend from "../../VectorLegend/LineLegend";

// import type { Layer } from "../../../layer";

interface LegendItemPreviewProps {
  legend: Layer.CustomLegendItem;
}

const LegendItemPreview: React.FC<LegendItemPreviewProps> = (props) => {
  const { type, paint, desc } = props.legend;

  // if (type === "colorBar") {
  //   return (
  //     <StretchLegend
  //       style={{
  //         margin: "4px 0",
  //       }}
  //       colorBar={paint}
  //       desc={desc}
  //     />
  //   );
  // }

  // return (
  //   <LegendItem
  //     style={{
  //       margin: "6px 4px",
  //     }}
  //     legend={
  //       type === "point" ? (
  //         <CircleLegend paint={paint} />
  //       ) : type === "line" ? (
  //         <LineLegend paint={paint} />
  //       ) : type === "polygon" ? (
  //         <FillLegend paint={paint} />
  //       ) : type === "icon" ? (
  //         <ImageLegend paint={paint} />
  //       ) : null
  //     }
  //     desc={desc}
  //   />
  // );
  return <>LegendItemPreview</>;
};

export default LegendItemPreview;

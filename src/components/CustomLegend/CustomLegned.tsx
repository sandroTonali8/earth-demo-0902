import { useMemo, useState } from "react";

import "./CustomLegend.module.scss";

import { IconEdit } from "@douyinfe/semi-icons";
import { Button, Tooltip } from "@douyinfe/semi-ui";

import useT from "@/hooks/use-t";

import { RenderLegendContent } from "../Legend";
import LegendItemPreview from "./LegendPreview/LegendItemPreview";

import type { Layer } from "@/typings/layer";

interface LegendViewProps {
  legend: Layer.LayerLegend;
  style?: React.CSSProperties;
  className?: string;
}
export const LegendView: React.FC<LegendViewProps> = (props) => {
  const { legend, style, className = "" } = props;
  if (!legend) return null;
  const { name, tip, legends } = legend;
  console.log("legends", legends);

  return (
    <div className={`legend-view ${className}`} style={style}>
      {!!name && <div className="name">{name}</div>}
      {!!tip && <div className="tip">{tip}</div>}
      <div className="legend-container">
        {legends?.map((item, index) => (
          <LegendItemPreview key={item.desc + index.toString()} legend={item} />
        ))}
      </div>
    </div>
  );
};

interface CustomLegendProps {
  layerItem: Layer.layerManageItem;
  legend?: Layer.LayerLegend;
  onChange?: (value: Layer.LayerLegend | undefined) => void;
}

const CustomLegend: React.FC<CustomLegendProps> = (props) => {
  const t = useT();
  const { layerItem, legend, onChange } = props;

  // const content = useMemo(() => {
  //   return RenderLegendContent({ layerItem: layerItem });
  // }, [layerItem.renderOptions]);
  console.log("legend", legend);

  return (
    <div className="custom-legend">
      {legend && <LegendView legend={legend} />}
    </div>
  );
};

export default CustomLegend;

import { useMemo, useState } from "react";

import "./CustomLegend.module.scss";

import { IconEdit } from "@douyinfe/semi-icons";
import { Button, Tooltip } from "@douyinfe/semi-ui";

import useT from "@/hooks/use-t";

import { RenderLegendContent } from "../Legend";
import LegendEdit from "./LegendEdit/LegendEdit";
import LegendItemPreview from "./LegendPreview/LegendItemPreview";

import type { Layer, LayerLegend } from "@/typings/layer";

interface LegendViewProps {
  legend: LayerLegend;
  style?: React.CSSProperties;
  className?: string;
}
export const LegendView: React.FC<LegendViewProps> = (props) => {
  const { legend, style, className = "" } = props;

  if (!legend) return null;
  const { name, tip, legends } = legend;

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
  legend?: LayerLegend;
  onChange?: (value: LayerLegend | undefined) => void;
}

const CustomLegend: React.FC<CustomLegendProps> = (props) => {
  const t = useT();
  const { layerItem, legend, onChange } = props;
  const layer = layerItem.layer;
  const [showCustomLegend, setShowCustomLegend] = useState(false);
  const [hovered, setHovered] = useState(false);

  const content = useMemo(() => {
    return RenderLegendContent({ layerItem: layerItem });
  }, [layerItem.layer.renderOptions]);

  const showMask = Boolean(legend?.legends.length) || content !== null;

  return (
    <div className="custom-legend">
      {legend && <LegendView legend={legend} />}
      {!layer.customLegend?.cover && content}

      <div
        className={`legend-handle ${showMask ? "mask" : ""}`}
        onMouseOver={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        {!showMask && (
          <Button
            size="small"
            onClick={() => {
              setShowCustomLegend(true);
            }}
          >
            map.legend.custom
          </Button>
        )}
        {showMask && hovered && (
          <Tooltip mouseLeaveDelay={0} content={"map.carto.picLegend.modify"}>
            <Button
              size="small"
              icon={<IconEdit />}
              onClick={() => setShowCustomLegend(true)}
            />
          </Tooltip>
        )}
      </div>

      {/* <LegendEdit
        layer={layer}
        defaultValue={legend}
        onOk={(val) => {
          if (onChange) onChange(val);
          setShowCustomLegend(false);
        }}
        visible={showCustomLegend}
        onCancel={() => setShowCustomLegend(false)}
      /> */}
    </div>
  );
};

export default CustomLegend;

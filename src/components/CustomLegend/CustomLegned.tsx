import useT from "@/hooks/use-t";
import { cn } from "@/utils/shadcn";

import styles from "./CustomLegend.module.scss";

import LegendItemPreview from "./LegendItemPreview";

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

  return (
    <div className={cn(`${className}`, styles["legend-view"])} style={style}>
      {!!name && <div className={cn(styles["name"])}>{name}</div>}
      {!!tip && <div className={cn(styles["tip"])}>{tip}</div>}
      <div className={cn(styles["legend-container"])}>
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

  return (
    <div className="custom-legend">
      {legend && <LegendView legend={legend} />}
    </div>
  );
};

export default CustomLegend;

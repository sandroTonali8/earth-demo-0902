import { useLayer } from "@/hooks/use-layer";

import CustomLegend from "./CustomLegend";
import { mockLegends } from "./chore";

import type { Layer } from "@/typings/layer";

type EditableLegendContentProps = {
  layerItem: Layer.layerManageItem;
};
const EditableLegendContent = (props: EditableLegendContentProps) => {
  const { layerItem } = props;
  const { updateLayer, renderLayer } = useLayer();

  return (
    <div className="editable-legend-content">
      <CustomLegend
        layerItem={layerItem}
        // legend={{ legends: mockLegends }}
        legend={layerItem?.layer.LayerLegend}
      />
    </div>
  );
};

export default EditableLegendContent;

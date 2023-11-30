import { useLayer } from "@/hooks/use-layer";

import CustomLegend from "../CustomLegend";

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
        legend={layerItem.layer.customLegend}
        onChange={(val) => {
          updateLayer({
            ...layerItem,
            layer: {
              ...layerItem.layer,
              customLegend: val,
            },
          });
        }}
      />
    </div>
  );
};

export default EditableLegendContent;

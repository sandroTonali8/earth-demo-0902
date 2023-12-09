import CustomLegend from "./CustomLegend";

import type { Layer } from "@/typings/layer";

type EditableLegendContentProps = {
  layerItem: Layer.layerManageItem;
};
const EditableLegendContent = (props: EditableLegendContentProps) => {
  const { layerItem } = props;

  return (
    <CustomLegend
      layerItem={layerItem}
      // legend={{ legends: mockLegends }}
      legend={layerItem?.layer.LayerLegend}
    />
  );
};

export default EditableLegendContent;

import { withField } from "@douyinfe/semi-ui";

import VectorRender from "@/pages/home/components/VectorRender";

import GeoJsonRenderConfig from "./renderConfig";
import GeoJsonClusterRenderOption from "./renderConfig/ClusterRenderConfig";
import GeoJsonSymbolRenderOption from "./renderConfig/SymbolRenderConfig";

import type { GeoJsonLayerItem } from "@/utils/EarthPlugins/plugin-geojson-loader";

export type GeoJSONRenderMethodsProps = {
  geoType: GeoJsonLayerItem["type"];
  layer: GeoJsonLayerItem;
  onChange?: (values: GeoJsonLayerItem["renderOptions"]) => void;
  initialValues?: GeoJsonLayerItem["renderOptions"];
  value?: GeoJsonLayerItem["renderOptions"];
};

const GeoJsonRender: React.FC<GeoJSONRenderMethodsProps> = (props) => {
  return (
    <VectorRender
      {...props}
      renderConfig={GeoJsonRenderConfig}
      symbolRenderOption={GeoJsonSymbolRenderOption}
      clusterRenderOption={GeoJsonClusterRenderOption}
    />
  );
};

export default GeoJsonRender;

export const GeoJsonRenderFormItem = withField(
  (props: GeoJSONRenderMethodsProps) => {
    const { validateStatus, ...rest } = props as any;
    return <GeoJsonRender {...rest} />;
  },
);

import { withField } from "@douyinfe/semi-ui";

import VectorRender from "@/pages/home/components/VectorRender";

import GeoJsonRenderConfig from "./renderConfig";
import GeoJsonClusterRenderOption from "./renderConfig/ClusterRenderConfig";
import GeoJsonSymbolRenderOption from "./renderConfig/SymbolRenderConfig";

import type { Layer } from "@/typings/layer";
import type { GeoJsonStyle } from "cesium-extends";

type GeoJSONRenderMethodsProps = {
  geoType: "polygon" | "line" | "point" | "mix";
  layer: Layer.Layer;
  onValuesChange?: (values: GeoJsonStyle) => void;
  initialValues?: GeoJsonStyle;
  value?: GeoJsonStyle;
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

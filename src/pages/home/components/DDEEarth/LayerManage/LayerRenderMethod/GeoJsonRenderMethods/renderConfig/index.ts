import LineRenderConfig from "./LineRenderConfig";
import MixRenderConfig from "./MixRenderConfig";
import PointRenderConfig from "./PointRenderConfig";
import PolygonRenderConfig from "./PolygonRenderConfig";

const GeoJsonRenderConfig = {
  polygon: PolygonRenderConfig,
  line: LineRenderConfig,
  point: PointRenderConfig,
  mix: MixRenderConfig,
};

export default GeoJsonRenderConfig;

export { DefaultColor, NoDataColor } from "./ConstantEnum";

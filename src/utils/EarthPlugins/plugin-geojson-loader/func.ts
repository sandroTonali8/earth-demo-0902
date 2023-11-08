import type { GeoJsonType } from "./constant";

export function GeoJSONTypeConvert(geo: GeoJSON.Geometry) {
  const { type } = geo ?? {};
  let simpleType: GeoJsonType;
  switch (type) {
    case "LineString":
    case "MultiLineString":
      simpleType = "line";
      break;
    case "MultiPoint":
    case "Point":
      simpleType = "point";
      break;
    case "Polygon":
    case "MultiPolygon":
      simpleType = "polygon";
      break;
    default:
      simpleType = "mix";
  }
  return {
    type,
    simpleType,
  };
}

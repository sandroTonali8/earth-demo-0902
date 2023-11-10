import * as turf from "@turf/turf";

import type { GeoJsonType } from "./constant";

export function GeoJSONTypeConvert(geo: GeoJSON.GeoJSON) {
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

export function summaryGeoJSON(geo: GeoJSON.GeoJSON) {
  if (geo.type === "FeatureCollection") {
    let type = GeoJSONTypeConvert(geo.features[0]?.geometry).simpleType;
    const data: Record<string, any>[] = [];
    geo.features.map((item) => {
      data.push({
        ...item.properties,
        geojson: item,
      });
      if (type && GeoJSONTypeConvert(item.geometry).simpleType !== type) {
        type = "mix";
      }
    });
    return {
      type,
    };
  }

  if (geo.type === "Feature") {
    return {
      type: GeoJSONTypeConvert(geo.geometry).simpleType,
    };
  }

  if (geo.type) {
    return {
      type: GeoJSONTypeConvert(geo).simpleType,
    };
  }

  return null;
}

export function getGeoJsonViewPort(geojson: any) {
  const [minLon, minLat, maxLon, maxLat] = turf.bbox(geojson);
  const height = Math.max(
    Math.max(maxLon - minLon, maxLat - minLat) * 150000,
    1000,
  ); // min height 1000m
  const viewPort = [(minLon + maxLon) / 2, (minLat + maxLat) / 2, height];
  return viewPort;
}

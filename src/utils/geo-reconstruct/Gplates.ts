import type { PointCollectionPrimitve } from "./PointCollectionPrimitive";
import type { PolygonCollectionPrimitive } from "./PolygonCollectionPrimitive";
import type { PolylineCollectionPrimitve } from "./PolylineCollectionPrimitive";

export type GeoReconstructPrimitive =
  | PolylineCollectionPrimitve
  | PolygonCollectionPrimitive
  | PointCollectionPrimitve;
export type ReconstrucType = GeoReconstructPrimitive["type"];

export type GplatesConstructorOptions = {
  polygon: string;
  rots: string[];
  type?: ReconstrucType;
  age?: number;
  colorBar?: Record<string, string>;
};
export class Gplates {
  constructor(data: GplatesConstructorOptions) {}
}

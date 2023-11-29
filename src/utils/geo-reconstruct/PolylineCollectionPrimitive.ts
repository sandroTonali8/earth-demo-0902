import {
  ColorGeometryInstanceAttribute,
  GeometryInstance,
  PolylineColorAppearance,
  PolylineGeometry,
} from "cesium";
import { Primitive } from "cesium";

import { GplatePrimitiveCollection } from "./GplatePrimitiveCollection";

import type { DataOptions } from "./GplatePrimitiveCollection";

export class PolylineCollectionPrimitve extends GplatePrimitiveCollection {
  type = "Polyline" as const;

  generatePrimitive(options: DataOptions): Primitive | undefined {
    const { positions, color, id, show } = options;
    if (!positions) return undefined;

    const geometry = new PolylineGeometry({
      positions: positions,
      vertexFormat: PolylineColorAppearance.VERTEX_FORMAT,
      width: 5,
    });
    const instance = new GeometryInstance({
      id: id,
      geometry: geometry,
      attributes: {
        color: ColorGeometryInstanceAttribute.fromColor(color),
      },
    });
    const primitive = new Primitive({
      geometryInstances: instance,
      appearance: new PolylineColorAppearance(),
      asynchronous: false,
      show: show,
    });
    return primitive;
  }
}

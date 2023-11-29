import {
  ColorGeometryInstanceAttribute,
  GeometryInstance,
  Matrix4,
  PolylineColorAppearance,
  PolylineGeometry,
  Primitive,
} from "cesium";

import { CustomPrimitive } from "./CustomPrimitive";

import type { DataOptions } from "./GplatePrimitiveCollection";

export class CustomPolylinePrimitive extends CustomPrimitive {
  type = "Polyline" as const;

  getGeometryInstance(options: DataOptions): GeometryInstance | undefined {
    const { positions, color, id, show, modelMatrix } = options;
    if (!show || !positions) return undefined;

    const geometry = new PolylineGeometry({
      positions: positions,
      vertexFormat: PolylineColorAppearance.VERTEX_FORMAT,
      width: 5,
    });
    const instances = new GeometryInstance({
      id: id,
      geometry: geometry,
      attributes: {
        color: ColorGeometryInstanceAttribute.fromColor(color),
      },
      modelMatrix: modelMatrix
        ? Matrix4.fromRotation(modelMatrix)
        : Matrix4.IDENTITY,
    });
    return instances;
  }

  getPrimitive(): Primitive {
    const polygonInstances = Object.values(this._instances).filter(
      (item) => item !== undefined,
    ) as GeometryInstance[];
    return new Primitive({
      geometryInstances: polygonInstances,
      appearance: new PolylineColorAppearance(),
      asynchronous: false,
    });
  }
}

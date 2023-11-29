import {
  ColorGeometryInstanceAttribute,
  EllipsoidSurfaceAppearance,
  GeometryInstance,
  Matrix4,
  PerInstanceColorAppearance,
  PolygonGeometry,
  PolygonHierarchy,
  Primitive,
} from "cesium";

import { CustomPrimitive } from "./CustomPrimitive";

import type { DataOptions } from "./GplatePrimitiveCollection";

export class CustomPolygonPrimitive extends CustomPrimitive {
  type = "Polygon" as const;

  getGeometryInstance(options: DataOptions): GeometryInstance | undefined {
    const { positions, color, id, show, modelMatrix } = options;
    if (!show || !positions) return undefined;

    const geometry = new PolygonGeometry({
      polygonHierarchy: new PolygonHierarchy(positions),
      vertexFormat: EllipsoidSurfaceAppearance.VERTEX_FORMAT,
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
      appearance: new PerInstanceColorAppearance({
        flat: true,
      }),
      asynchronous: false,
    });
  }
}

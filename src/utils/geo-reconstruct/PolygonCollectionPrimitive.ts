import {
  EllipsoidSurfaceAppearance,
  GeometryInstance,
  Material,
  PolygonGeometry,
  PolygonHierarchy,
} from "cesium";
import { Primitive } from "cesium";

import { GplatePrimitiveCollection } from "./GplatePrimitiveCollection";

import type { DataOptions } from "./GplatePrimitiveCollection";

export class PolygonCollectionPrimitive extends GplatePrimitiveCollection {
  type = "Polygon" as const;

  generatePrimitive(options: DataOptions): Primitive | undefined {
    const { positions, color, id, show } = options;
    if (!positions) return undefined;

    const geometry = new PolygonGeometry({
      polygonHierarchy: new PolygonHierarchy(positions),
      vertexFormat: EllipsoidSurfaceAppearance.VERTEX_FORMAT,
    });
    const instance = new GeometryInstance({
      id: id,
      geometry: geometry,
    });
    const primitive = new Primitive({
      geometryInstances: instance,
      appearance: new EllipsoidSurfaceAppearance({
        material: Material.fromType("Color", {
          color: color,
        }),
        renderState: {
          depthTest: {
            enabled: false,
          },
        },
      }),
      asynchronous: false,
      show: show,
    });
    return primitive;
  }
}

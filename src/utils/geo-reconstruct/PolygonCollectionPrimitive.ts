import {
  ColorGeometryInstanceAttribute,
  EllipsoidSurfaceAppearance,
  GeometryInstance,
  PerInstanceColorAppearance,
  PolygonGeometry,
  PolygonHierarchy,
  Primitive,
  destroyObject,
} from "cesium";

import type { Cartesian3, Color } from "cesium";
import type { FrameState } from "./PointCollectionPrimitive";

interface PolygonOptions {
  positions?: Cartesian3[] | null;
  color: Color;
  id: string;
  show?: boolean;
}

export class PolygonCollectionPrimitive {
  private _polygons: Record<string, GeometryInstance | undefined> = {};

  private _primitive: Primitive | undefined;
  data: PolygonOptions[];
  type = "Polygon" as const;
  constructor(data: PolygonOptions[]) {
    this.data = data;
    this.updateData(data);
  }

  private getGeometryInstance(
    options: PolygonOptions,
  ): GeometryInstance | undefined {
    const { positions, color, id, show } = options;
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
    });
    return instances;
  }

  updateData(data: PolygonOptions[]) {
    this.data = data;
    data.map((options) => {
      const { show, id } = options;
      if (!show) {
        this._polygons[id] = undefined;
      } else {
        this._polygons[id] = this.getGeometryInstance(options);
      }
    });
    this._primitive = (this._primitive && this._primitive.destroy()) as any;
    this._primitive = this.getPrimitive();
  }

  private getPrimitive(): Primitive {
    const polygonInstances = Object.values(this._polygons).filter(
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

  public update(context: FrameState): void {
    if (this._primitive) {
      (this._primitive as any).update(context);
    }
  }

  public isDestroyed(): boolean {
    return false;
  }

  public destroy() {
    this._primitive = (this._primitive && this._primitive.destroy()) as any;
    return destroyObject(this);
  }
}

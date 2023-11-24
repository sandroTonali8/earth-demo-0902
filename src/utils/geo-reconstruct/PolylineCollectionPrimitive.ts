import {
  ColorGeometryInstanceAttribute,
  GeometryInstance,
  PolylineColorAppearance,
  PolylineGeometry,
  Primitive,
  destroyObject,
} from "cesium";

import type { Cartesian3, Color } from "cesium";
import type { FrameState } from "./PointCollectionPrimitive";

interface PolylineOptions {
  positions?: Cartesian3[] | null;
  color: Color;
  id: string;
  show?: boolean;
}

export class PolylineCollectionPrimitve {
  private _polylines: Record<string, GeometryInstance | undefined> = {};

  private _primitive: Primitive | undefined;
  data: PolylineOptions[];
  type = "Polyline" as const;
  constructor(data: PolylineOptions[]) {
    this.data = data;
    this.updateData(data);
  }

  private getGeometryInstance(
    options: PolylineOptions,
  ): GeometryInstance | undefined {
    const { positions, color, id, show } = options;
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
    });
    return instances;
  }

  updateData(data: PolylineOptions[]) {
    this.data = data;
    data.map((options) => {
      const { show, id } = options;
      if (!show) {
        this._polylines[id] = undefined;
      } else {
        this._polylines[id] = this.getGeometryInstance(options);
      }
    });
    this._primitive = (this._primitive && this._primitive.destroy()) as any;
    this._primitive = this.getPrimitive();
  }

  private getPrimitive(): Primitive {
    const polygonInstances = Object.values(this._polylines).filter(
      (item) => item !== undefined,
    ) as GeometryInstance[];
    return new Primitive({
      geometryInstances: polygonInstances,
      appearance: new PolylineColorAppearance(),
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

import { destroyObject } from "cesium";

import type { GeometryInstance, Primitive } from "cesium";
import type { DataOptions } from "./GplatePrimitiveCollection";
import type { FrameState } from "./GplatesPrimitive";

export abstract class CustomPrimitive {
  protected _instances: Record<string, GeometryInstance | undefined> = {};

  protected _primitive: Primitive | undefined;
  data: DataOptions[];
  abstract type: string;
  constructor(data: DataOptions[]) {
    this.data = data;
    this.updateData(data);
  }

  abstract getGeometryInstance(
    options: DataOptions,
  ): GeometryInstance | undefined;

  get instance() {
    return this;
  }

  updateData(data: DataOptions[]) {
    data.map((options, index) => {
      const newData: DataOptions = {
        ...options,
        positions: this.data[index].positions,
      };
      const { show, id } = newData;
      if (!show) {
        this._instances[id] = undefined;
      } else {
        this._instances[id] = this.getGeometryInstance(newData);
      }
    });

    this._primitive = (this._primitive && this._primitive.destroy()) as any;
    this._primitive = this.getPrimitive();
  }

  abstract getPrimitive(): Primitive;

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

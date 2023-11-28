import {
  PointPrimitiveCollection,
  PrimitiveCollection,
  destroyObject,
} from "cesium";

import type { Cartesian3, Color, JulianDate } from "cesium";

export interface FrameState {
  time: JulianDate;
}

interface PointOptions {
  positions?: Cartesian3[] | null;
  color: Color;
  id: string;
  show?: boolean;
}

export class PointCollectionPrimitve {
  private _pointCollections: PointPrimitiveCollection =
    new PointPrimitiveCollection();

  private _primitive: PrimitiveCollection | undefined;
  data: PointOptions[];
  type = "Point" as const;
  constructor(data: PointOptions[]) {
    this.data = data;
    data.map((options) => {
      const { positions, color, id, show } = options;
      positions?.map((position, index) => {
        this._pointCollections.add({
          id: id + index,
          position,
          color,
          show,
        });
      });
    });
    this._primitive = new PrimitiveCollection();
    this._primitive.add(this._pointCollections);
  }

  updateData(data: PointOptions[]) {
    this.data = data;
    let index = 0;
    data.map((options) => {
      options.positions?.map((position) => {
        const point = this._pointCollections?.get(index);
        if (point) {
          point.position = position;
          point.show = options.show ?? true;
        }
        index++;
      });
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

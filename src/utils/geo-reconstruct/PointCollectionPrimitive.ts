import {
  PointPrimitiveCollection,
  PrimitiveCollection,
  destroyObject,
} from "cesium";
import { Cartesian3, Matrix3 } from "cesium";

import type { Color, JulianDate } from "cesium";

interface PointOptions {
  positions?: Cartesian3[] | null;
  color: Color;
  id: string;
  show?: boolean;
}

export class PointCollectionPrimitve {
  private _pointCollections: PointPrimitiveCollection =
    new PointPrimitiveCollection();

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
  }

  get instance() {
    return this._pointCollections;
  }

  updateData(
    data: {
      id: string;
      show?: boolean;
      modelMatrix?: Matrix3;
    }[],
  ) {
    let index = 0;
    data.map((options) => {
      const { id, show, modelMatrix } = options;
      const dataItem = this.data.find((item) => item.id === id);
      dataItem?.positions?.map((position) => {
        const point = this._pointCollections?.get(index);
        if (point) {
          if (modelMatrix) {
            const newPosition = Matrix3.multiplyByVector(
              modelMatrix,
              position,
              new Cartesian3(),
            );
            point.position = newPosition;
          }
          point.show = show ?? true;
        }
        index++;
      });
    });
  }
}

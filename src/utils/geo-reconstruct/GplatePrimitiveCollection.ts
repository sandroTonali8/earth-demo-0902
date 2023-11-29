import {
  ColorGeometryInstanceAttribute,
  EllipsoidSurfaceAppearance,
  GeometryInstance,
  Material,
  Matrix4,
  PolygonGeometry,
  PolygonHierarchy,
  PrimitiveCollection,
} from "cesium";

import type {
  Cartesian3,
  Color,
  Matrix3,
  PointPrimitiveCollection,
  Primitive,
} from "cesium";

export interface DataOptions {
  positions?: Cartesian3[] | null;
  color: Color;
  id: string;
  show?: boolean;
  modelMatrix?: Matrix3;
}

export abstract class GplatePrimitiveCollection {
  data: DataOptions[];
  abstract type: string;
  private _primitiveCollection: PrimitiveCollection;
  constructor(data: DataOptions[]) {
    this.data = data;
    this._primitiveCollection = new PrimitiveCollection();
    data.map((options) => {
      const primitive = this.generatePrimitive(options);
      this._primitiveCollection.add(primitive);
    });
  }

  get instance(): PrimitiveCollection {
    return this._primitiveCollection;
  }

  abstract generatePrimitive(
    options: DataOptions,
  ): Primitive | PointPrimitiveCollection | undefined;

  updateData(
    data: {
      id: string;
      show?: boolean;
      modelMatrix?: Matrix3;
    }[],
  ) {
    data.map((item, index) => {
      const { id, show, modelMatrix } = item;
      const primitive = this._primitiveCollection.get(index) as Primitive;
      if (primitive && modelMatrix) {
        primitive.modelMatrix = Matrix4.fromRotation(modelMatrix);
      }
      primitive.show = show ?? true;
    });
  }
}

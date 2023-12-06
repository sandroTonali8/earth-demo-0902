import {
  Math as CMath,
  Cartesian3,
  Color,
  Quaternion,
  QuaternionSpline,
  destroyObject,
} from "cesium";
import { SceneMode } from "cesium";
import { nanoid } from "nanoid";

import { CustomPolygonPrimitive } from "./CustomPolygonPrimitive";
import { CustomPolylinePrimitive } from "./CustomPolylinePrimitive";
import { PointCollectionPrimitve } from "./PointCollectionPrimitive";
import { PolygonCollectionPrimitive } from "./PolygonCollectionPrimitive";
import { PolylineCollectionPrimitve } from "./PolylineCollectionPrimitive";
import { convertFileContentToJson } from "./handleRot";
import { getRotateMatirxAtAge } from "./rotate";

import type { JulianDate, Viewer } from "cesium";
import type { DataOptions } from "./GplatePrimitiveCollection";
import type { RotItem, RotSplineItem } from "./handleRot";
import type { PaleoData, PaleoItem } from "./typing";

export interface FrameState {
  time: JulianDate;
  mode: SceneMode;
}

export type ReconstrucType = "Polyline" | "Polygon" | "Point";

export type GplatesConstructorOptions = {
  files: {
    polygon: string;
    rots: string[];
  };
  type?: ReconstrucType;
  age?: number;
  colorBar?: Record<string, string>;
};

export class GplatesPrimitive {
  files: { polygon: string; rots: string[] };
  paleoData: PaleoData[] = [];
  ready = false;
  rotData: Record<string, RotSplineItem> = {};
  private _type: ReconstrucType;
  colorBar: Record<string, string>;
  private _primitive: any = undefined;
  private _mode!: SceneMode;
  data: DataOptions[] = [];
  object:
    | PolylineCollectionPrimitve
    | PolygonCollectionPrimitive
    | PointCollectionPrimitve
    | CustomPolygonPrimitive
    | CustomPolylinePrimitive
    | undefined;
  private _age: number;
  private _isDestroyed: boolean = false;

  constructor(
    private viewer: Viewer,
    data: GplatesConstructorOptions,
  ) {
    this.files = data.files;
    this._type = data.type ?? "Polygon";
    this.colorBar = data.colorBar ?? {};
    this._age = data.age ?? 0;
  }

  get type() {
    return this._type;
  }

  get age() {
    return this._age;
  }

  async updateType(value: ReconstrucType) {
    if (value === this._type) return;
    this._type = value;
    this._updatePrimitive();
  }

  async updateAge(val: number, force = false) {
    if (val === this._age && !force) return;

    if (this.object) {
      const newData = await Promise.all(
        this.paleoData.map(async (item) => {
          const modelMatrix = await this.getRotateMatrix(item.plateId, val);
          return {
            modelMatrix,
            color: item.color,
            time: item.time,
            id: item.id,
            show: val >= item.time.end && val <= item.time.begine,
          };
        }),
      );
      this._age = val;
      this.object.updateData(newData);
      this.viewer.scene.requestRender();
    }
  }

  async getRotateMatrix(plateId: string, age: number) {
    return getRotateMatirxAtAge(plateId, this.rotData, age);
  }

  async init() {
    this.paleoData = await this.getPaleoDataFlatten(this.files.polygon);
    this.rotData = await this.handleRot(this.files.rots);
    this.data = this.paleoData.map((item) => ({
      positions: item.positions,
      color: item.color,
      id: item.id,
      show: 0 >= item.time.end && 0 <= item.time.begine,
    }));
    this.ready = true;
    return this;
  }

  private async _updatePrimitive() {
    const Constructor = this._getConstructorByMode(this._mode, this._type);
    if (Constructor) {
      const object = new Constructor(this.data);
      this.object = object;
      this._primitive = object.instance;
      await this.updateAge(this._age, this.ready);
    }
  }

  private _getConstructorByMode(mode: SceneMode, type: ReconstrucType) {
    if (type === "Point") return PointCollectionPrimitve;
    if (mode !== SceneMode.SCENE3D) {
      if (type === "Polygon") return CustomPolygonPrimitive;
      if (type === "Polyline") return CustomPolylinePrimitive;
    } else {
      if (type === "Polygon") return PolygonCollectionPrimitive;
      if (type === "Polyline") return PolylineCollectionPrimitve;
    }
  }

  async getPaleoDataFlatten(url: string) {
    const res: PaleoData[] = [];

    const colors: Record<string, Color> = {};
    //色带范围
    const colorBand = [
      [0, 155, 184],
      [47, 181, 131],
      [132, 185, 79],
      [255, 183, 53],
      [255, 130, 70],
      [235, 76, 77],
      [212, 37, 80],
      [154, 49, 110],
    ];
    const polygons: PaleoItem[] = await (await fetch(url)).json();
    polygons.map((item) => {
      if (!colors[item.PlateID]) {
        //通过随机数种子定位色带位置
        const seed = (colorBand.length - 1) * Math.random();
        const index = Math.floor(seed);
        const rate = seed - index;
        colors[item.PlateID] = this.colorBar[item.PlateID]
          ? Color.fromCssColorString(this.colorBar[item.PlateID])
          : new Color(
              (colorBand[index][0] +
                (colorBand[index + 1][0] - colorBand[index][0]) * rate) /
                255,
              (colorBand[index][1] +
                (colorBand[index + 1][1] - colorBand[index][1]) * rate) /
                255,
              (colorBand[index][2] +
                (colorBand[index + 1][2] - colorBand[index][2]) * rate) /
                255,
              1,
            );
      }
      res.push({
        id: nanoid(),
        featureId: item.FeatureID,
        plateId: item.PlateID,
        positions: item.Polygon[0].PosList.map((pos) =>
          Cartesian3.fromDegrees(pos.Longitude, pos.Latitude),
        ),
        lonlats: item.Polygon[0].PosList.map((pos) => [
          pos.Longitude,
          pos.Latitude,
        ]),
        time: {
          begine: item.ValidTime.Begin,
          end: item.ValidTime.End,
        },
        color: colors[item.PlateID],
      });
    });

    return res;
  }

  async readFileAndConvertToJson(urls: string[]) {
    const contents = await Promise.all(
      urls.map(async (rotUrl) => {
        return (await fetch(rotUrl)).text();
      }),
    );
    return convertFileContentToJson(contents.join("\n"));
  }

  createQuaternionFromRotation(item: RotItem): Quaternion {
    return Quaternion.fromAxisAngle(
      Cartesian3.fromDegrees(item.rotation.longitude, item.rotation.latitude),
      CMath.toRadians(item.rotation.angle),
    );
  }

  async handleRot(urls: string[]) {
    const contents = await Promise.all(
      urls.map(async (rotUrl) => {
        return (await fetch(rotUrl)).text();
      }),
    );
    const rot = convertFileContentToJson(contents.join("\n"));
    const res: Record<string, RotSplineItem> = {};
    Object.entries(rot).map(([key, value]) => {
      const items = [...value];
      if (items.length === 0) return;

      const times = items.map((item) => item.age);
      const points = items.map(this.createQuaternionFromRotation);

      const spline =
        times.length > 1
          ? new QuaternionSpline({
              times,
              points,
            })
          : undefined;

      res[key] = {
        spline,
        items,
      };
    });

    return res;
  }

  public update(context: FrameState): void {
    const { mode } = context;
    if (
      !this.ready ||
      (this._primitive && (mode === this._mode || this._type === "Point"))
    ) {
      this._primitive?.update(context);
      return;
    }

    this._primitive = (this._primitive && this._primitive.destroy()) as any;
    this._mode = mode;
    this._updatePrimitive().then(() => {
      this._primitive?.update(context);
    });
  }

  public isDestroyed(): boolean {
    return this._isDestroyed;
  }

  public destroy() {
    this._primitive = (this._primitive && this._primitive.destroy()) as any;
    this._isDestroyed = true;
    return destroyObject(this);
  }
}

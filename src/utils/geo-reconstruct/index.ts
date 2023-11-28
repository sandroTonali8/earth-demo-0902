import { PointCollectionPrimitve } from "./PointCollectionPrimitive";
import { PolygonCollectionPrimitive } from "./PolygonCollectionPrimitive";
import { PolylineCollectionPrimitve } from "./PolylineCollectionPrimitive";
import { getPaleoDataFlatten } from "./getPaleoData";
import { handleRot } from "./handleRot";
import { rotatePoints } from "./rotate";

export type GeoReconstructPrimitive =
  | PolylineCollectionPrimitve
  | PolygonCollectionPrimitive
  | PointCollectionPrimitve;
export type ReconstrucType = GeoReconstructPrimitive["type"];

export async function generatePrimitive(type: ReconstrucType, age?: number) {
  const paleoDatas = await getPaleoDataFlatten();
  const data = paleoDatas.map((item) => ({
    positions: item.positions,
    color: item.color,
    id: item.id,
    show: !(0 > item.time.begine || 0 < item.time.end),
  }));

  let primitive: GeoReconstructPrimitive;
  if (type === "Point") {
    primitive = new PointCollectionPrimitve(data);
  } else if (type === "Polygon") {
    primitive = new PolygonCollectionPrimitive(data);
  } else {
    primitive = new PolylineCollectionPrimitve(data);
  }

  if (age) await changePrimitiveAge(primitive, age);

  return primitive;
}

export async function changePrimitiveAge(
  primitive: GeoReconstructPrimitive,
  age: number,
) {
  const paleoDatas = await getPaleoDataFlatten();
  const rotData = await handleRot();

  const newData = await Promise.all(
    paleoDatas.map(async (item) => {
      const positions = await rotatePoints(
        item.positions,
        item.plateId,
        rotData,
        age,
      );
      return {
        positions,
        color: item.color,
        id: item.id,
        show: !(age >= item.time.begine || age < item.time.end),
      };
    }),
  );

  primitive.updateData(newData);
}

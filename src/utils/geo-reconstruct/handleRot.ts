import {
  Math as CMath,
  Cartesian3,
  Quaternion,
  QuaternionSpline,
} from "cesium";

export type RotItem = {
  plateId: string;
  age: number;
  rotation: {
    latitude: number;
    longitude: number;
    angle: number;
  };
  relatedId: string;
};

export function convertFileContentToJson(content: string) {
  const lines = content.trim().split("\n");
  const res: Record<string, RotItem[]> = {};

  lines.forEach((line) => {
    const [plateId, age, rotationLat, rotationLon, rotationAngle, relatedId] =
      line.trim().split(/\s+/);
    if (!plateId || typeof +age !== "number") return;

    if (!res[plateId]) {
      res[plateId] = [];
    }
    const data = {
      plateId: plateId,
      age: Number(age),
      rotation: {
        latitude: Number(rotationLat),
        longitude: Number(rotationLon),
        angle: Number(rotationAngle),
      },
      relatedId: relatedId,
    };
    const lastItem = res[plateId][res[plateId].length - 1];

    if (
      lastItem &&
      data.age === lastItem.age &&
      data.relatedId === lastItem.relatedId
    )
      return;

    if (lastItem?.age === data.age) {
      lastItem.age -= 0.01;
    }
    res[plateId].push(data);
  });

  console.log(res);
  return res;
}

export async function readFileAndConvertToJson() {
  const contents = await Promise.all(
    [
      "./geo/Global_EB_250-0Ma_GK07_Matthews++.rot",
      "./geo/Global_EB_410-250Ma_GK07_Matthews++.rot",
    ].map(async (rotUrl) => {
      return (await fetch(rotUrl)).text();
    }),
  );
  return convertFileContentToJson(contents.join("\n"));
}

export type RotSplineItem = {
  spline?: QuaternionSpline;
  items: RotItem[];
};

let rotData: Record<string, RotSplineItem>;
export async function handleRot() {
  if (rotData) return rotData;

  const rot = await readFileAndConvertToJson();
  const res: Record<string, RotSplineItem> = {};
  Object.entries(rot).map(([key, value]) => {
    const items = [...value];
    if (items.length === 0) return;

    const times = items.map((item) => item.age);
    const points = items.map(createQuaternionFromRotation);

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

  rotData = res;

  return res;
}

function createQuaternionFromRotation(item: RotItem): Quaternion {
  return Quaternion.fromAxisAngle(
    Cartesian3.fromDegrees(item.rotation.longitude, item.rotation.latitude),
    CMath.toRadians(item.rotation.angle),
  );
}

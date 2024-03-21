import { request } from "./http-client";
import { getTifValueByPos } from "./tiff";

export async function getProfileMap(points: number[][]) {
  const res = await request<API.Template<API.ProfileMap>>(
    "/platform-open/dataAtom/section/stat",
    {
      method: "POST",
      data: {
        points,
        divideNum: 99,
      },
    },
  );

  const res1 = await request<API.Template<API.ProfileMap>>(
    "/platform-open/dataAtom/section/staticStat",
    {
      method: "POST",
      data: {
        points,
        divideNum: 99,
      },
    },
  );

  const res2 = await request<API.Template<API.ProfileMap>>(
    "/platform-open/dataAtom/section/dynamicStat",
    {
      method: "POST",
      data: {
        points,
        divideNum: 99,
      },
    },
  );

  if (!res.data) return undefined;

  const { altitude, isostatic_gravity, crustal, magnetism } = res.data.source;
  const urls = [altitude, isostatic_gravity, crustal, magnetism];
  const positions = res.data.points;

  const result = await getTifValueByPos({ urls, positions });

  const list = res.data.list;

  const landform: Record<string, string> = {};
  res.data.legend.landform?.forEach(
    (item: { type: string | number; color: any }) => {
      landform[item.type] = item.color;
    },
  );

  const lithology: Record<string, string> = {};
  res.data.legend.lithology?.forEach(
    (item: { type: string | number; color: any }) => {
      lithology[item.type] = item.color;
    },
  );

  const newResult: API.ProfileMapResult = {
    total: 100,
    list: list.map((item, index) => ({
      altitude: result[0][index],
      gravity: result[1][index],
      crustal: result[2][index],
      magnetism: result[3][index],
      ...item,
    })),
    legend: {
      landform: res.data.legend.landform ?? [],
      lithology: res.data.legend.lithology ?? [],
    },
  };

  return newResult;
}

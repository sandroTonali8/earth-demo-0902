import { random } from "lodash";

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

  if (!res.data) return undefined;

  const { altitude, isostatic_gravity, crustal, magnetism } = res.data.source;
  const urls = [altitude, isostatic_gravity, crustal, magnetism];
  const positions = res.data.points;

  const result = await getTifValueByPos({ urls, positions });
  const list = res.data.list;

  const landformLenged: Record<string, string> = {},
    lithologyLegend: Record<string, string> = {};

  const landforms = {} as any;
  res.data.legend.landform.forEach(
    (item: { type: string | number; color: any }) => {
      landforms[item.type] = item.color;
    },
  );

  const lithologys = {} as any;
  res.data.legend.lithology.forEach(
    (item: { type: string | number; color: any }) => {
      lithologys[item.type] = item.color;
    },
  );

  list.map((item) => {
    if (!landformLenged[item.landform]) {
      landformLenged[item.landform] = landforms[item.landform];
    }

    if (!lithologyLegend[item.lithology]) {
      lithologyLegend[item.lithology] = lithologys[item.lithology];
    }
  });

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
      landform: landformLenged,
      lithology: lithologyLegend,
    },
  };

  return newResult;
}

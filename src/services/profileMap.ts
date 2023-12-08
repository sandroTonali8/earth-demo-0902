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

  const rockTypes = [
    "Granite",
    "Limestone",
    "Sandstone",
    "Shale",
    "Slate",
    "Marble",
    "Basalt",
    "Gneiss",
    "Quartzite",
    "Schist",
    "Chalk",
    "Conglomerate",
    "Dolomite",
    "Gabbro",
    "Rhyolite",
    "Obsidian",
    "Pumice",
    "Serpentine",
    "Siltstone",
    "Gypsum",
  ];

  const colors = [
    "#e54d42",
    "#879bd7",
    "#b2db9e",
    "#fbd88a",
    "#f39494",
    "#9dd3e8",
    "#1cbbb4",
    "#f37b1d",
    "#39b54a",
    "#fbbd08",
    "#8dc63f",
    "#2C3E50",
    "#6495ed",
    "#b0c4de",
    "#b0929f",
    "#9D2933",
    "#D24D57",
    "#EAF2D3",
    "#63dab0",
    "#f68f16",
    "#a9dff9",
    "#4991ff",
    "#5c7095",
    "#fde696",
    "#8a5be9",
    "#e9837f",
    "#2452b2",
  ];
  const landformLenged: Record<string, string> = {},
    lithologyLegend: Record<string, string> = {};

  const landforms = {} as any;
  res.data.legend.landform.forEach(
    (item: { type: string | number; color: any }) => {
      landforms[item.type] = item.color;
    },
  );

  // const lithologys = {} as any;
  // res.data.legend.geology.forEach(
  //   (item: { type: string | number; color: any }) => {
  //     lithologys[item.type] = item.color;
  //   },
  // );

  list.map((item) => {
    if (!landformLenged[item.landform]) {
      landformLenged[item.landform] = landforms[item.landform];
    }

    // if (!lithologyLegend[item.geology]) {
    //   lithologyLegend[item.geology] = landforms[item.geology];
    // }
  });

  const lithologys = list.map(() => {
    const type = rockTypes[random(rockTypes.length - 1, false)];
    if (!lithologyLegend[type]) {
      lithologyLegend[type] =
        colors[(Object.keys(lithologyLegend).length + 1) % colors.length];
    }
    return type;
  });

  const newResult: API.ProfileMapResult = {
    total: 100,
    list: list.map((item, index) => ({
      altitude: result[0][index],
      gravity: result[1][index],
      crustal: result[2][index],
      magnetism: result[3][index],
      lithology: lithologys[index],
      ...item,
    })),
    legend: {
      landform: landformLenged,
      lithology: lithologyLegend,
    },
  };

  return newResult;
}

import * as turf from "@turf/turf";
import { Color } from "cesium";
import { random } from "lodash";

function sampleMiddlePoints(positions: number[][], num = 100): number[][] {
  const line = turf.lineString(positions);
  const lineLength = turf.length(line);
  const stepSize = lineLength / num;
  const sampledPoints: number[][] = [];

  for (let i = 0; i < num; i++) {
    const distance = stepSize * (i + 1);
    const pointOnLine = turf.along(line, distance);
    const { geometry } = pointOnLine;
    if (geometry && geometry.type === "Point" && geometry.coordinates) {
      sampledPoints.push(geometry.coordinates);
    }
  }

  return sampledPoints;
}

/**
 * 根据positions获取剖面图谱信息
 * @param positions
 * @returns
 */
export async function getProfileMapData(positions: number[][]) {
  const sampledPoints = sampleMiddlePoints(positions);
  const landforms = [
    "Mountain",
    "Hill",
    "Valley",
    "Plateau",
    "Canyon",
    "Plain",
    "Desert",
    "Coastline",
    "Island",
    "Peninsula",
    "Delta",
    "Volcano",
    "Glacier",
    "Cave",
    "Waterfall",
    "Cliff",
    "Gorge",
    "Marsh",
    "Swamp",
    "Coral reef",
  ];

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

  const data: API.ProfileMapResult = {
    total: 100,
    source: {
      /** gebco 的cogtiff链接 */
      altitude: "",
      /** 沉积物的cogtif链接 */
      sediment: "",
      /** 地壳的cogtif链接 */
      crustal: "",
      /** 重力的cogtif链接 */
      gravity: "",
    },
    list: sampledPoints.map((point, index) => ({
      index,
      lon: point[0],
      lat: point[1],
      /** 海拔 */
      altitude: +random(-1000, 3000).toFixed(2),
      /** 地貌 */
      landform: landforms[random(landforms.length - 1, false)],
      /** 岩性, 1:500万地质图 */
      lithology: rockTypes[random(landforms.length - 1, false)],
      /** 沉积物 */
      sediment: +random(0, 100).toFixed(2),
      /** 地壳 */
      crustal: +random(0, 100).toFixed(2),
      /** 重力 */
      gravity: +random(0, 100).toFixed(2),
    })),
    legend: {
      landform: landforms.map((item) => ({
        type: item,
        color: colors[Math.floor(Math.random() * colors.length)],
      })),
      lithology: rockTypes.map((item) => ({
        type: item,
        color: colors[Math.floor(Math.random() * colors.length)],
      })),
    },
  };

  return data;
}

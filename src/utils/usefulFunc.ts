import { safeJSONStringify } from "./json";

export function convertDEGToDMS(deg: number, isLat: boolean) {
  const absolute = Math.abs(deg);

  const degrees = ~~absolute;
  const minutesNotTruncated = (absolute - degrees) * 60;
  const minutes = ~~minutesNotTruncated;
  const seconds = ((minutesNotTruncated - minutes) * 60).toFixed(2);

  let minSec = "";
  if (minutes || seconds !== "0.00") minSec += minutes + "'";
  if (seconds !== "0.00") minSec += seconds + '"';

  return `${degrees}°${minSec.padStart(2, "0")} ${
    isLat ? (deg >= 0 ? "N" : "S") : deg >= 0 ? "E" : "W"
  }`;
}

/**
 * 将经纬度数值转换为经纬度字符串
 */
export function lonLat2DMS(lonLat: number[]) {
  const DMS = [
    convertDEGToDMS(lonLat[0], false),
    convertDEGToDMS(lonLat[1], true),
  ];
  if (lonLat[2]) DMS.push(lonLat[2].toFixed(0) + "m");
  return DMS;
}

/** 数组转字符串 */
export function array2string(arr: any[]) {
  let str = "[";
  arr.map((val, index) => {
    const prefix = index ? ", " : "";
    if (Array.isArray(val)) {
      str += prefix + array2string(val);
    } else if (typeof arr === "object") {
      str += prefix + safeJSONStringify(val);
    } else {
      str += prefix + String(val);
    }
  });
  str += "]";
  return str;
}

/** 判断数据类型 */
export function judgeType(value: any) {
  const type = typeof value;

  if (type === "string") {
    if (/<[a-z]+\d?(\s+[\w-]+=("[^"]*"|'[^']*'))*\s*\/?>|&#?\w+;/i.test(value))
      return "html";
    if (/\.(jpeg|jpg|gif|png)$/.test(value)) return "pic";
  }

  if (type !== "object") return type;
  else {
    if (Array.isArray(value)) {
      if (value.every((val) => !isNaN(val[0]) && !isNaN(val[1])))
        return "2dNumberArray";
      else return "array";
    } else return "object";
  }
}

/**
 * 输入一串经纬度,计算四至
 */
export function calculateRange(coors: number[][]) {
  return {
    minLon: Math.min(...coors.map((item) => item[0])),
    minLat: Math.min(...coors.map((item) => item[1])),
    maxLon: Math.max(...coors.map((item) => item[0])),
    maxLat: Math.max(...coors.map((item) => item[1])),
  };
}

/**
 * 经纬度四至转多边形
 * @param rect 四至[最小大经度，最小大纬度]
 * @returns {string} bound
 */
export function lnglatRange2Boundary(
  rect:
    | [minx: number, maxx: number, miny: number, maxy: number]
    | null
    | undefined,
) {
  if (!rect || rect.length !== 4) return undefined;
  const bound =
    "POLYGON((" +
    [
      [rect[0], rect[2]],
      [rect[1], rect[2]],
      [rect[1], rect[3]],
      [rect[0], rect[3]],
      [rect[0], rect[2]],
    ]
      .map((coor) => coor.join(" "))
      .join(",") +
    "))";
  return bound;
}

/**
 * 坐标串转多边形
 * @param coors 坐标串
 * @returns {string} bound
 */
export function coors2Boundary(coors: number[][]) {
  if (!coors) return undefined;
  if (coors.length === 2) {
    const bbox = calculateRange(coors);
    return lnglatRange2Boundary([
      bbox.minLon,
      bbox.maxLon,
      bbox.minLat,
      bbox.maxLat,
    ]);
  }
  if (coors[coors.length - 1] !== coors[0]) {
    coors.push(coors[0]);
  }
  const bound =
    "POLYGON((" + coors.map((coor) => coor.join(" ")).join(",") + "))";
  return bound;
}

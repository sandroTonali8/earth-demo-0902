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

import TimeScaleVersions from "./geoTimescale";
import { TMSPaleogeographyDataSet } from "./mock/dataSets";

import type { IntervalItem } from "@zjugis/geo-timeline";

/**
 * 根据名称获取古地理时间轴版本信息
 */
export function getGeoTimeScale() {
  return Promise.resolve(TimeScaleVersions);
}

/**
 * 根据名称获取古地理时间轴版本信息
 */
export async function getGeoTimeScaleByName(name: string | undefined) {
  const targetItem = TimeScaleVersions.find((item) => item.name === name);
  if (typeof targetItem?.data === "string") {
    const res = await fetch(targetItem.data)
      .then((res) => res.json())
      .then((res) => res);
    targetItem.data = res;
  }
  return Promise.resolve(
    targetItem as {
      name: string;
      desc?: string;
      image?: string;
      data: IntervalItem[];
    },
  );
}

export function getGeoTimeLayer(geotime: { start: number; end: number }) {
  const { end } = geotime;
  const layers = TMSPaleogeographyDataSet.layers.sort(
    (a, b) => (a.geologicAge ?? 0) - (b.geologicAge ?? 0),
  );
  let layer = layers[0];
  layers.map((item) => {
    if (item.geologicAge && item.geologicAge < end) {
      layer = item;
    }
  });
  return layer;
}

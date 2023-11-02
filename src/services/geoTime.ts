import TimeScaleVersions from "./geoTimescale";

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

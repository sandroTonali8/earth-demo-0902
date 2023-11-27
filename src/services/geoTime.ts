import GTS2020 from "./geoTimescale/GTS_2020_simple.json";
import { TMSPaleogeographyDataSet } from "./mock/dataSets";

import type { IntervalItem } from "@zjugis/geo-timeline";

export function getGeoTimeScale() {
  return GTS2020;
}

export function getGeoTimeLayer(geotime: IntervalItem | undefined) {
  const { end } = geotime ?? { end: 0 };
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

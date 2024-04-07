import { atom } from "jotai";

import { getGeoTimeScale } from "@/services/geoTime";

import type { IntervalItem } from "@zjugis/geo-timeline";

const timeScale = getGeoTimeScale();
const name = new URLSearchParams(location.href).get("stage");
const interval = timeScale.find((item) => item.name === name);

export const geotimeAtom = atom<
  { start: number; end: number; name?: string } | undefined
>(interval);

export const geoAgeAtom = atom(interval?.end ?? 0);

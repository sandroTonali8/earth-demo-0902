import { atom } from "jotai";

import type { Layer } from "@/typings/layer";

export const albumAtom = atom<{
  id: string;
  layers: Layer.LayerItem[];
}>({
  id: "",
  layers: [],
});

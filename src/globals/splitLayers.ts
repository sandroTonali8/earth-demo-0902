import { atom } from "jotai";

import type { Layer } from "@/typings/layer";

export const splitLayersAtom = atom<Layer.layerManageItem[]>([]);

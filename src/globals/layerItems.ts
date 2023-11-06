import { atom } from "jotai";

import type { Layer } from "@/typings/layer";

export const layerItemsAtom = atom<Layer.layerManageItem[]>([]);

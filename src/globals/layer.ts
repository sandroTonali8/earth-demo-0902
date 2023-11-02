import { atom } from "jotai";

import type { LayerItem } from "dde-earth";

const layers = atom<LayerItem[]>([]);

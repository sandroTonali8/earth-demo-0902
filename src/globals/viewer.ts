import { atom } from "jotai";

import type { Earth } from "@/utils/dde-earth";
import type { Viewer } from "cesium";

export const viewerAtom = atom<Viewer | undefined>(undefined);

export const earthAtom = atom<Earth | undefined>(undefined);

export const doubleViewerAtom = atom<Viewer | undefined>(undefined);

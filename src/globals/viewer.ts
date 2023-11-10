import { atom } from "jotai";

import type { Viewer } from "cesium";

export const viewerAtom = atom<Viewer | undefined>(undefined);

export const doubleViewerAtom = atom<Viewer | undefined>(undefined);

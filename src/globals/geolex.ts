import { atom } from "jotai";

import type { Entity, PropertyBag } from "cesium";

export const lexPropertyAtom = atom<PropertyBag | null>(null);

export const lexPositionAtom = atom<number[] | null>(null);

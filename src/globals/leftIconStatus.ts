import { atom } from "jotai";

export const leftIconStatusAtom = atom("expand");
export const getLeftIconStatusAtom = atom((get) => get(leftIconStatusAtom));

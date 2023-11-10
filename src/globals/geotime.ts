import { atom } from "jotai";

export const geotimeAtom = atom<{
  start: number;
  end: number;
}>({
  start: 0,
  end: 0,
});

import { atom } from "jotai";

export const albumAtom = atom<{
  id: string;
  layers: API.Layer[];
}>({
  id: "",
  layers: [],
});

import { atom } from "jotai";

export const subjectAtom = atom<{
  name: string | null;
}>({
  name: "",
});

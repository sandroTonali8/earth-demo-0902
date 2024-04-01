import { atom } from "jotai";

export const projectAtom = atom<API.ProjectConfig | undefined>(undefined);
export const loadingProjectId = atom<string | undefined>(undefined);

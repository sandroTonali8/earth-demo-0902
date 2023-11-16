import { atom } from "jotai";

export const hoverIngItem = atom<{
  dataIndex: number | null;
  seriesIndex: number | null;
}>({
  dataIndex: null,
  seriesIndex: null,
});

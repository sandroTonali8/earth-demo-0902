import { atom } from "jotai";

interface payloadType {
  layerName?: string;
  url: string;
  method: string;
  layer?: string;
  style?: string;
  tileMatrixSetID?: string;
  srs?: string;
  maximumLevel?: number;
}
export interface baseMapType {
  name: string;
  bgImg?: string;
  payload?: payloadType;
}

export const currentBaseMap = atom<{
  first: baseMapType;
  double: baseMapType;
  firstDefaultPayload: payloadType | null;
  doubleDefaultPayload: payloadType | null;
}>({
  first: {
    name: "Default",
  },
  double: {
    name: "Default",
  },
  firstDefaultPayload: null,
  doubleDefaultPayload: null,
});

import { Ion } from "cesium";

import { Earth } from "@/utils/dde-earth";

type MapObjType = {
  name: string;
  type: "main" | "double" | "other";
  obj: Earth;
};

export let earth: Earth | undefined = undefined;
export let doubleEarth: Earth | undefined = undefined;
export const MapObjs: Map<string, Earth> = new Map();

Ion.defaultAccessToken =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJqdGkiOiI4OGQwZTM2MC00NjkzLTRkZTgtYTU5MS0xZTA1NTljYWQyN2UiLCJpZCI6NTUwODUsImlhdCI6MTYyMDM5NjQ3NH0.lu_JBwyngYucPsvbCZt-xzmzgfwEKwcRXiYs5uV8uTM";

export const addEarth = (mapObjItem: MapObjType) => {
  if (!(mapObjItem.obj instanceof Earth)) {
    return false;
  }
  if (MapObjs.get(mapObjItem.name) !== undefined) {
    return false;
  }
  if (mapObjItem.type === "main") {
    if (earth) {
      return false;
    } else {
      earth = mapObjItem.obj;
    }
  }

  if (mapObjItem.type === "double") {
    if (doubleEarth) {
      return false;
    } else {
      doubleEarth = mapObjItem.obj;
    }
  }

  MapObjs.set(mapObjItem.name, mapObjItem.obj);
  return true;
};

export function getEarth(name: string) {
  return MapObjs.get(name);
}

export const removeEarth = (name: string) => {
  const mapObj = MapObjs.get(name);
  mapObj?.destroy();
  if (mapObj === earth) {
    earth = undefined;
  }
  if (mapObj) {
    MapObjs.delete(name);
    return true;
  } else {
    return false;
  }
};

import * as turf from "@turf/turf";
import { Math as CMath, Cartesian2, defined } from "cesium";
import { Cartesian3 } from "cesium";

import { earth } from "@/globals/earth";

import preHandleLayer from "./preHandleLayer";

import type { Viewer } from "cesium";
import type { GeoJsonColor } from "cesium-extends";
import type { GeoJsonLayerItem } from "./EarthPlugins/plugin-geojson-loader";
import type { LayerItem } from "./dde-earth/core";

/**
 * Cartesian2 坐标转经纬度
 */
export function CartesiantoLonlat(
  cartesian: Cartesian2 | Cartesian3 | undefined,
  viewer: Viewer,
  height?: number,
) {
  const scene = viewer.scene;
  let pos = undefined;
  let cartesian3: Cartesian3 | undefined;

  if (cartesian instanceof Cartesian2) {
    const pickedObject = scene.pick(cartesian);
    if (scene.pickPositionSupported && defined(pickedObject)) {
      cartesian3 = viewer.scene.pickPosition(cartesian);
    } else {
      cartesian3 = viewer.camera.pickEllipsoid(cartesian);
    }
  } else {
    cartesian3 = cartesian;
  }

  if (cartesian3) {
    const cartographic = viewer.scene.globe.ellipsoid.cartesianToCartographic(
      cartesian3 as Cartesian3,
    );
    // 将弧度转为度的十进制度表示
    const lon = +CMath.toDegrees(cartographic.longitude).toFixed(6);
    const lat = +CMath.toDegrees(cartographic.latitude).toFixed(6);
    pos = [lon, lat, height ?? cartographic.height];
  }
  return pos;
}

export function setViewPort(
  viewer: Viewer | undefined,
  viewPort: number[],
  duration = 0.5,
) {
  if (!viewer || viewer.isDestroyed()) return;
  viewer?.camera.flyTo({
    destination: Cartesian3.fromDegrees(viewPort[0], viewPort[1], viewPort[2]),
    orientation: {
      heading: CMath.toRadians(0),
      pitch: CMath.toRadians(-90),
      roll: CMath.toRadians(0),
    },
    duration,
  });
}

export function getLevel(viewer: Viewer) {
  const height = viewer.camera.positionCartographic.height;
  if (height > 48000000) {
    return 0;
  } else if (height > 24000000) {
    return 1;
  } else if (height > 12000000) {
    return 2;
  } else if (height > 6000000) {
    return 3;
  } else if (height > 3000000) {
    return 4;
  } else if (height > 1500000) {
    return 5;
  } else if (height > 750000) {
    return 6;
  } else if (height > 375000) {
    return 7;
  } else if (height > 187500) {
    return 8;
  } else if (height > 93750) {
    return 9;
  } else if (height > 46875) {
    return 10;
  } else if (height > 23437.5) {
    return 11;
  } else if (height > 11718.75) {
    return 12;
  } else if (height > 5859.38) {
    return 13;
  } else if (height > 2929.69) {
    return 14;
  } else if (height > 1464.84) {
    return 15;
  } else if (height > 732.42) {
    return 16;
  } else if (height > 366.21) {
    return 17;
  } else {
    return 18;
  }
}

let heighLightGeo: LayerItem[] = [];

const generateGeo = async (
  geo: any,
  color: GeoJsonColor = {
    r: 255,
    g: 0,
    b: 0,
    a: 0.8,
  },
) => {
  const layerItem = (await preHandleLayer({
    layerName: "heighlightItem",
    id: "heighlightItem_" + new Date(),
    url: geo,
    method: "primitiveGeojson",
  })) as GeoJsonLayerItem.Data;
  const config = layerItem.renderOptions?.config as any;
  if (config) config.color = color;
  if (layerItem.type === "point" && config) {
    config["label-size"] = 10;
  }
  return earth?.addLayer(layerItem, {
    zoom: false,
  });
};

/**
 * 高亮geojson
 * @param geos 需要高亮的geos
 */
export const heighLightGeojson = (geos: any[], color?: GeoJsonColor) => {
  if (!earth?.viewer) return false;

  geos.map(async (geo) => {
    if (geo) {
      generateGeo(geo, color).then((data) => {
        data && heighLightGeo.push(data);
      });
    }
  });
  earth.viewer.scene.requestRender();
  return true;
};
/**
 * 清除已高亮的geojson
 */
export const clearHeighLightGeo = () => {
  const temp: any[] = [];
  heighLightGeo.map((geo) => {
    if (!earth?.removeLayer(geo.id)) {
      temp.push(geo);
    }
  });
  earth?.viewer.scene.requestRender();
  heighLightGeo = temp;
};

export const zoomToHeighLightItem = () => {
  if (!earth?.viewer) return false;
  // earth?.viewer.flyTo(heighLightGeo);
  heighLightGeo[0].zoomTo();
};

export const generateGeoJson = (boundarys: string[]) => {
  if (!boundarys) return undefined;
  const coordinates: number[][][] = [];
  boundarys.map((bound) => {
    const result = (bound ?? "").match(/\(\((.+?)\)/);
    if (result) {
      const coors = result[1]
        .split(",")
        .map((item) => item.split(" ").map((val) => Number(val)));
      coordinates.push(coors);
    }
  });
  if (!coordinates.length) return undefined;

  return turf.polygon(coordinates);
};

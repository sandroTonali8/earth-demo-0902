import { Math as CMath, Cartesian2, defined } from "cesium";

import type { Cartesian3, Viewer } from "cesium";

export function cartesiantoLonlat(
  viewer: Viewer,
  cartesian: Cartesian2 | Cartesian3 | undefined,
  height?: number,
) {
  let pos = undefined;
  let cartesian3: Cartesian3 | undefined;

  if (cartesian instanceof Cartesian2) {
    cartesian3 = viewer.camera.pickEllipsoid(cartesian);
  } else {
    cartesian3 = cartesian;
  }

  if (cartesian3) {
    const cartographic = viewer.scene.globe.ellipsoid.cartesianToCartographic(
      cartesian3 as Cartesian3,
    );
    // 将弧度转为度的十进制度表示
    const lon = +CMath.toDegrees(cartographic.longitude);
    const lat = +CMath.toDegrees(cartographic.latitude);
    pos = [lon, lat, height ?? cartographic.height];
  }
  return pos;
}

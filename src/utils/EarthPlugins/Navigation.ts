import { Cartesian3 } from "cesium";
import { ZoomControl } from "cesium-extends";

import Compass from "../cesiumWidget/Compass";
import { BasePlugin } from "../dde-earth";

import type { Earth } from "../dde-earth";

export class Navigation extends BasePlugin {
  name = "Navigation";
  compass!: Compass;
  zoomControl!: ZoomControl;

  init(earth: Earth) {
    this._init(earth);
    const defaultView = earth.options.defaultViewPort as number[];
    this.compass = new Compass(earth.viewer);
    this.zoomControl = new ZoomControl(earth.viewer, {
      home: Cartesian3.fromDegrees(
        defaultView[0],
        defaultView[1],
        defaultView[2],
      ),
    });
    return this;
  }
}

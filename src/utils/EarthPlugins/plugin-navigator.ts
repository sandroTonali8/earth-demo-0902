import { Cartesian3 } from "cesium";
import { ZoomControl } from "cesium-extends";

import Compass from "../cesiumWidget/Compass";
import { BasePlugin } from "../dde-earth";

import type { Earth } from "../dde-earth";

export class Navigator extends BasePlugin {
  name = "Navigator";
  compass!: Compass;
  zoomControl!: ZoomControl;

  get enable() {
    return this.compass.enabled;
  }

  set enable(val: boolean) {
    this.compass.enabled = val;
    this.zoomControl.enabled = val;
  }

  hide() {
    this.compass.hide();
    this.zoomControl.hide();
  }

  show() {
    this.compass.show();
    this.zoomControl.show();
  }

  init(earth: Earth, options?: Navigator.Options) {
    this._init(earth);
    const defaultView = earth.options.defaultViewPort as number[];
    this.compass = new Compass(earth.viewer, options?.compass);
    this.zoomControl = new ZoomControl(earth.viewer, {
      home: Cartesian3.fromDegrees(
        defaultView[0],
        defaultView[1],
        defaultView[2],
      ),
      ...options?.zoomControl,
    });
    return this;
  }

  destroy(): void {
    this.compass.destroy();
    this.zoomControl.destroy();
  }
}

export namespace Navigator {
  export type Options = {
    zoomControl?: {
      container?: Element;
      home?: Cartesian3;
      tips?: {
        zoomIn?: string;
        zoomOut?: string;
        refresh?: string;
      };
    };
    compass?: {
      container?: Element;
      tips?: {
        inner?: string;
        outer?: string;
      };
    };
  };
}

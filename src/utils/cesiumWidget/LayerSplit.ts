import * as Cesium from "cesium";

import type { ImageryLayer, ScreenSpaceEventHandler, Viewer } from "cesium";

export default class LayerSplitTool {
  private handler: ScreenSpaceEventHandler;
  private _viewer: Viewer;
  private _layers: ImageryLayer[];
  private _callback: (val: number) => void;
  get layers() {
    return this._layers;
  }
  set layers(val: ImageryLayer[]) {
    this._layers.map((layer) => {
      if (layer instanceof Cesium.ImageryLayer) {
        layer.splitDirection = Cesium.SplitDirection.NONE;
      }
    });
    val.map((layer) => {
      if (layer instanceof Cesium.ImageryLayer) {
        layer.splitDirection = Cesium.SplitDirection.LEFT;
      }
    });
    this._viewer.scene.requestRender();
    this._layers = val;
  }
  private _slider: HTMLElement;
  private _moveActive: boolean;

  constructor(
    viewer: Viewer,
    elementId: string,
    layers: any[],
    callback: (val: number) => void = () => {},
  ) {
    if (!viewer) {
      throw new Error("unvalid params!");
    }
    this._viewer = viewer;
    this._layers = layers;
    this._callback = callback;
    const slider = document.getElementById(elementId);
    if (!slider) {
      throw new Error("can not find HTMLElement with id:" + elementId);
    }
    this._slider = slider;
    this.handler = new Cesium.ScreenSpaceEventHandler(slider as any);
    this._moveActive = false;
    this.init();
  }

  private move = (movement: any) => {
    if (!this._moveActive || !this._slider.parentElement) {
      return;
    }

    const relativeOffset = movement.endPosition.x;
    const splitPosition =
      (this._slider.offsetLeft + relativeOffset) /
      this._slider.parentElement.offsetWidth;
    if (splitPosition <= 1 && splitPosition >= 0) {
      this._slider.style.left = 100.0 * splitPosition + "%";
      this._callback(100.0 * splitPosition);
      this._viewer.scene.splitPosition = splitPosition;
      this._viewer.scene.requestRender();
    }
  };

  init() {
    if (!this._slider.parentElement) return;
    this._layers.map((layer) => {
      if (layer instanceof Cesium.ImageryLayer) {
        layer.splitDirection = Cesium.SplitDirection.LEFT;
      }
    });
    this._viewer.scene.splitPosition =
      this._slider.offsetLeft / this._slider.parentElement.offsetWidth;
    this.handler.setInputAction(() => {
      this._moveActive = true;
    }, Cesium.ScreenSpaceEventType.LEFT_DOWN);
    this.handler.setInputAction(() => {
      this._moveActive = true;
    }, Cesium.ScreenSpaceEventType.PINCH_START);

    this.handler.setInputAction(
      this.move,
      Cesium.ScreenSpaceEventType.MOUSE_MOVE,
    );
    this.handler.setInputAction(
      this.move,
      Cesium.ScreenSpaceEventType.PINCH_MOVE,
    );

    this.handler.setInputAction(() => {
      this._moveActive = false;
    }, Cesium.ScreenSpaceEventType.LEFT_UP);
    this.handler.setInputAction(() => {
      this._moveActive = false;
    }, Cesium.ScreenSpaceEventType.PINCH_END);
    this._viewer.scene.requestRender();
  }

  stop() {
    this.handler.removeInputAction(Cesium.ScreenSpaceEventType.LEFT_DOWN);
    this.handler.removeInputAction(Cesium.ScreenSpaceEventType.PINCH_START);
    this.handler.removeInputAction(Cesium.ScreenSpaceEventType.MOUSE_MOVE);
    this.handler.removeInputAction(Cesium.ScreenSpaceEventType.PINCH_MOVE);
    this.handler.removeInputAction(Cesium.ScreenSpaceEventType.LEFT_UP);
    this.handler.removeInputAction(Cesium.ScreenSpaceEventType.PINCH_END);
    this._layers.map((layer) => {
      if (layer instanceof Cesium.ImageryLayer) {
        layer.splitDirection = Cesium.SplitDirection.NONE;
      }
    });
    this._viewer.scene.requestRender();
  }

  destroy() {
    if (!this._viewer || this._viewer.isDestroyed()) return;
    this.stop();
    this.handler.destroy();
  }
}

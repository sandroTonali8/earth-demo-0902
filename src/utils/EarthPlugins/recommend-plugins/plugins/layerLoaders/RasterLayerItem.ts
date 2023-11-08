import { LayerItem } from "@/utils/dde-earth";

import { DefaultRenderOptions } from "./constant";

import type { LayerManager } from "@/utils/dde-earth";
import type { ImageryLayer } from "cesium";

export abstract class RasterLayerItem<
  Data extends LayerManager.BaseLayer,
> extends LayerItem<Data, RasterLayerItem.Instance> {
  defaultRenderOptions = DefaultRenderOptions.raster;

  get show() {
    return this.instance?.show ?? false;
  }

  set show(val: boolean) {
    if (this.instance) this.instance.show = val;
  }

  remove() {
    if (this.instance) {
      return this.earth.viewer.imageryLayers.remove(this.instance);
    }
    return false;
  }

  zoomTo() {
    if (this.instance) {
      this.earth.viewer.flyTo(this.instance, {
        duration: 1,
      });
    }
  }

  async render(
    options: RasterLayerItem.RenderOptions,
    instance = this.instance,
  ) {
    if (instance) {
      Object.entries(options).map(([name, value]) => {
        if (Object.prototype.hasOwnProperty.call(instance, name)) {
          (instance as any)[name] = value;
        }
      });
    }
    this._renderOptions = {
      ...this._renderOptions,
      ...options,
    };
    this.earth.viewer.scene.requestRender();
    return instance;
  }
}

export namespace RasterLayerItem {
  export type Instance = ImageryLayer;

  export interface RenderOptions {
    alpha?: number;
    brightness?: number;
    hue?: number;
    saturation?: number;
    gamma?: number;
    contrast?: number;
  }
}

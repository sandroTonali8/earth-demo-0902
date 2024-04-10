import { BasePlugin } from "@/utils/dde-earth";

import { GeoJsonLayerItem } from "./GeoJsonLayerItem";
import { PrimitiveGeojsonLayerItem } from "./PrimitiveGeoJsonLayerItem";
import { DefaultGeoJsonRenderOptions } from "./constant";

import type { Earth } from "@/utils/dde-earth";

export class GeoJsonLayerLoader extends BasePlugin {
  constructor(options?: GeoJsonLayerLoader.Options) {
    super(options);
  }
  defaultRenderOptions = DefaultGeoJsonRenderOptions;

  init(earth: Earth) {
    this._init(earth);
    this.earth.layerManager.addLoader({
      geojson: async (earth: Earth, data: any) => {
        return new GeoJsonLayerItem(earth, data, {
          defaultRenderOptions: this.defaultRenderOptions,
        });
      },
      primitiveGeojson: async (earth: Earth, data: any) => {
        return new PrimitiveGeojsonLayerItem(earth, data, {
          defaultRenderOptions: this.defaultRenderOptions,
        });
      },
    });
    return this;
  }
}

export namespace GeoJsonLayerLoader {
  export interface Options extends BasePlugin.Options {
    defaultRenderOptions?: typeof DefaultGeoJsonRenderOptions;
  }
  export interface Loaders {
    geojson: (
      earth: Earth,
      data: GeoJsonLayerItem.Data,
    ) => Promise<GeoJsonLayerItem>;
    primitiveGeojson: (
      earth: Earth,
      data: PrimitiveGeojsonLayerItem.Data,
    ) => Promise<PrimitiveGeojsonLayerItem>;
  }
}

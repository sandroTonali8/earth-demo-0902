import { BasePlugin } from "@/utils/dde-earth";

import { DefaultRenderOptions } from "./constant";

import type { Earth } from "@/utils/dde-earth";
import type { GeoJsonLayerItem } from "./GeoJsonLayerItem";

export class GeoJsonLayerLoader extends BasePlugin {
  constructor(options?: GeoJsonLayerLoader.Options) {
    super(options);
  }
  defaultRenderOptions = DefaultRenderOptions;

  init(earth: Earth) {
    this._init(earth);
    this.earth.layerManager.addLoader({
      geojson: async (earth: Earth, data: any) => {
        const { GeoJsonLayerItem } = await import("./GeoJsonLayerItem");
        return new GeoJsonLayerItem(earth, data, {
          defaultRenderOptions: this.defaultRenderOptions,
        });
      },
    });
    return this;
  }
}

export namespace GeoJsonLayerLoader {
  export interface Options extends BasePlugin.Options {
    defaultRenderOptions?: typeof DefaultRenderOptions;
  }
  export interface Loaders {
    geojson: (
      earth: Earth,
      data: GeoJsonLayerItem.Data,
    ) => Promise<GeoJsonLayerItem>;
  }
}

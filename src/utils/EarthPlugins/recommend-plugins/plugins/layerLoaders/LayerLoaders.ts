import { BasePlugin, deepMerge } from "@/utils/dde-earth";

import { DefaultRenderOptions } from "./constant";

import type { Earth, LayerManager } from "@/utils/dde-earth";
import type { WMSLayerItem } from "./WMSLayerItem";
import type { WMTSLayerItem } from "./WMTSLayerItem";

export class LayerLoaders extends BasePlugin {
  readonly defaultRenderOptions: NonNullable<
    Required<LayerLoaders.Options["defaultRenderOptions"]>
  >;
  name = "LayerLoaders";

  constructor(options?: LayerLoaders.Options) {
    super(options);
    this.defaultRenderOptions = deepMerge(
      LayerLoaders.defaultRenderOptions,
      options?.defaultRenderOptions,
    );
  }

  init(earth: Earth) {
    this._init(earth);
    this.earth.layerManager.addLoader({
      wms: async (earth: Earth, data: any) => {
        const { WMSLayerItem } = await import("./WMSLayerItem");
        return new WMSLayerItem(earth, data, {
          defaultRenderOptions: this.defaultRenderOptions.wms,
        });
      },
      wmts: async (earth: Earth, data: any) => {
        const { WMTSLayerItem } = await import("./WMTSLayerItem");
        return new WMTSLayerItem(earth, data, {
          defaultRenderOptions: this.defaultRenderOptions.wmts,
        });
      },
    });
    return this;
  }
}

export namespace LayerLoaders {
  export interface Options extends BasePlugin.Options {
    defaultRenderOptions?: ExtractLoaderOptions<Loaders>;
  }
  export interface Loaders {
    wms: (earth: Earth, data: WMSLayerItem.Data) => Promise<WMSLayerItem>;
    wmts: (earth: Earth, data: WMTSLayerItem.Data) => Promise<WMTSLayerItem>;
  }

  export type ExtractLoaderOptions<T extends Loaders> = {
    [K in keyof T]: T[K] extends LayerManager.Loader<infer U, any>
      ? U["renderOptions"]
      : never;
  };

  export const defaultRenderOptions: NonNullable<
    Required<Options["defaultRenderOptions"]>
  > = {
    wms: DefaultRenderOptions.raster,
    wmts: DefaultRenderOptions.raster,
  };
}

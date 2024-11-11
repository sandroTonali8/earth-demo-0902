import { BasePlugin, deepMerge } from "@/utils/dde-earth";

import { PICLayerItem } from "./PICLayerItem";
import { TMSLayerItem } from "./TMSLayerItem";
import { WMSLayerItem } from "./WMSLayerItem";
import { WMTSLayerItem } from "./WMTSLayerItem";
import { DefaultRenderOptions } from "./constant";

import type { Earth, LayerManager } from "@/utils/dde-earth";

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
        return new WMSLayerItem(earth, data, {
          defaultRenderOptions: this.defaultRenderOptions.wms,
        });
      },
      wmts: async (earth: Earth, data: any) => {
        return new WMTSLayerItem(earth, data, {
          defaultRenderOptions: this.defaultRenderOptions.wmts,
        });
      },
      tms: async (earth: Earth, data: any) => {
        return new TMSLayerItem(earth, data, {
          defaultRenderOptions: this.defaultRenderOptions.tms,
        });
      },
      pic: async (earth: Earth, data: any) => {
        return new PICLayerItem(earth, data, {
          defaultRenderOptions: this.defaultRenderOptions.pic,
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
    tms: (earth: Earth, data: TMSLayerItem.Data) => Promise<TMSLayerItem>;
    pic: (earth: Earth, data: PICLayerItem.Data) => Promise<PICLayerItem>;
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
    tms: DefaultRenderOptions.raster,
    pic: DefaultRenderOptions.raster,
  };
}

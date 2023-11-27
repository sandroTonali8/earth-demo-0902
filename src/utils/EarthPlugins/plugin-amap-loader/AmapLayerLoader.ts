import { BasePlugin, deepMerge } from "@/utils/dde-earth";

import { AmapDefaultRenderOptions } from "./constant";

import type { Earth } from "@/utils/dde-earth";
import type { AmapLayerItem } from "./AmapLayerItem";

export class AmapLayerLoader extends BasePlugin {
  readonly defaultRenderOptions: NonNullable<
    Required<AmapLayerLoader.Options["defaultRenderOptions"]>
  >;
  constructor(options?: AmapLayerLoader.Options) {
    super(options);
    this.defaultRenderOptions = deepMerge(
      AmapDefaultRenderOptions,
      options?.defaultRenderOptions,
    ) as any;
  }

  init(earth: Earth) {
    this._init(earth);
    this.earth.layerManager.addLoader({
      amap: async (earth: Earth, data: any) => {
        const { AmapLayerItem } = await import("./AmapLayerItem");
        return new AmapLayerItem(earth, data, {
          defaultRenderOptions: this.defaultRenderOptions,
        });
      },
    });
    return this;
  }
}

export namespace AmapLayerLoader {
  export interface Options extends BasePlugin.Options {
    defaultRenderOptions?: AmapLayerItem.RenderOptions;
  }
  export interface Loaders {
    amap: (earth: Earth, data: AmapLayerItem.Data) => Promise<AmapLayerItem>;
  }
}

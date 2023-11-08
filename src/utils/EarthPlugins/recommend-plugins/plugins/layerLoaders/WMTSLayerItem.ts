import { WebMapTileServiceImageryProvider } from "cesium";

import { RasterLayerItem } from "./RasterLayerItem";

import type { LayerManager } from "@/utils/dde-earth";

export class WMTSLayerItem extends RasterLayerItem<WMTSLayerItem.Data> {
  async init(data: WMTSLayerItem.Data) {
    const imageryProvider = new WebMapTileServiceImageryProvider(data);
    const layer =
      this.earth.viewer.imageryLayers.addImageryProvider(imageryProvider);
    return layer;
  }
}

export namespace WMTSLayerItem {
  export type Method = "wmts";

  export type RenderOptions = RasterLayerItem.RenderOptions;

  export type Data = LayerManager.BaseLayer<Method, RenderOptions> &
    WebMapTileServiceImageryProvider.ConstructorOptions;
}

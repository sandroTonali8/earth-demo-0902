import { WebMapTileServiceImageryProvider } from "cesium";

import { RasterLayerItem } from "./RasterLayerItem";

export class WMTSLayerItem extends RasterLayerItem<WMTSLayerItem.Data> {
  async init(data: WMTSLayerItem.Data) {
    const imageryProvider = new WebMapTileServiceImageryProvider({
      style: "default",
      ...(this.handleData(data) as any),
    });
    const layer =
      this.earth.viewer.imageryLayers.addImageryProvider(imageryProvider);
    return layer;
  }
}

export namespace WMTSLayerItem {
  export type Method = "wmts";

  export type RenderOptions = RasterLayerItem.RenderOptions;

  export type Data = RasterLayerItem.Data<Method, RenderOptions> &
    WebMapTileServiceImageryProvider.ConstructorOptions;
}

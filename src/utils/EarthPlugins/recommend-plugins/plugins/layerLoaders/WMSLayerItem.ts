import { WebMapServiceImageryProvider } from "cesium";

import { RasterLayerItem } from "./RasterLayerItem";

export class WMSLayerItem extends RasterLayerItem<WMSLayerItem.Data> {
  async init(data: WMSLayerItem.Data) {
    const imageryProvider = new WebMapServiceImageryProvider(
      this.handleData(data),
    );
    const layer =
      this.earth.viewer.imageryLayers.addImageryProvider(imageryProvider);
    return layer;
  }
}

export namespace WMSLayerItem {
  export type Method = "wms";

  export type RenderOptions = RasterLayerItem.RenderOptions;

  export type Data = RasterLayerItem.Data<Method, RenderOptions> &
    WebMapServiceImageryProvider.ConstructorOptions;
}

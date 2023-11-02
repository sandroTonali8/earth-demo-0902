import type { TIFFLayerItem } from "@dde-earth/plugin-tiff-loader";
import type { WMSLayerItem } from "@dde-earth/recommend-plugins";

export namespace Layer {
  export type LayerObj = TIFFLayerItem | WMSLayerItem;
  export type LayerItem = LayerObj["data"] & {
    id: string;
  };

  export type RenderOptions = LayerObj["renderOptions"];

  export type RasterOptions = WMSLayerItem.RenderOptions;

  /**
   * 图层管理的数据类型
   */
  export type layerManageItem = {
    layerName: string;
    id: string;
    layer: LayerItem;
    layerObj: LayerObj;
    show?: boolean;
    /** 是否开启点击查询，默认为否 */
    enableQuery?: boolean;
    split?: boolean;
  };
}

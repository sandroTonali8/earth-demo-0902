import type { LayerItem } from "@/utils/dde-earth";
import type { WMSLayerItem } from "@dde-earth/recommend-plugins";

export namespace Layer {
  export type LayerObj = LayerItem;
  export type Layer = LayerObj["data"] & {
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
    layer: Layer;
    layerObj: LayerObj;
    show?: boolean;
    /** 是否开启点击查询，默认为否 */
    enableQuery?: boolean;
    split?: boolean;
  };
}

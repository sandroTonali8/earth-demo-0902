import type { AmapLayerItem } from "@/utils/EarthPlugins/plugin-amap-loader";
import type { GeoJsonLayerItem } from "@/utils/EarthPlugins/plugin-geojson-loader";
import type { TIFFLayerItem } from "@/utils/EarthPlugins/plugin-tiff-loader";
import type {
  TMSLayerItem,
  WMSLayerItem,
  WMTSLayerItem,
} from "@/utils/EarthPlugins/recommend-plugins/index";
import type { LayerItem } from "@/utils/dde-earth";

export namespace Layer {
  export type LayerObj = LayerItem;
  export interface BasicLayer {
    id: string;
    layerName: string;
    desc?: string;
    url: string;
    tags?: string;
    geologicAge?: number;
    subjects?: string[];
    image?: string | null;
  }

  export type RasterLayer = BasicLayer &
    (
      | TIFFLayerItem.Data
      | WMSLayerItem.Data
      | WMTSLayerItem.Data
      | TMSLayerItem.Data
      | AmapLayerItem.Data
    );

  export type GeoJsonLayer = Omit<BasicLayer, "url"> &
    Omit<GeoJsonLayerItem.Data, "method"> & {
      method: "geojson" | "primitiveGeojson";
    };

  export type Layer = RasterLayer | GeoJsonLayer;

  export type Method = Layer["method"];

  export type RenderOptions = LayerObj["renderOptions"];

  export type RasterOptions = WMSLayerItem.RenderOptions;

  /**
   * 图层管理的数据类型
   */
  export type layerManageItem = {
    layerName: string;
    id: string;
    layer: Layer.Layer;
    layerObj: LayerObj;
    show?: boolean;
    /** 是否开启点击查询，默认为否 */
    enableQuery?: boolean;
    split?: boolean;
  };
}

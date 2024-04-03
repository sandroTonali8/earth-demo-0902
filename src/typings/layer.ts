import type { AmapLayerItem } from "@/utils/EarthPlugins/plugin-amap-loader";
import type { GeoJsonLayerItem } from "@/utils/EarthPlugins/plugin-geojson-loader";
import type { Summary } from "@/utils/EarthPlugins/plugin-geojson-loader/func";
import type { TIFFLayerItem } from "@/utils/EarthPlugins/plugin-tiff-loader";
import type {
  TMSLayerItem,
  WMSLayerItem,
  WMTSLayerItem,
} from "@/utils/EarthPlugins/recommend-plugins/index";
import type { LayerItem, TerrainManager } from "@/utils/dde-earth";
import type { Resource } from "cesium";

export namespace Layer {
  export type LayerObj = LayerItem;
  export interface BasicLayer {
    id: string;
    layerName: string;
    desc?: string;
    url: string;
    tags?: string;
    geologicAge?: number;
    LayerLegend?: LayerLegend;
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
    } & {
      /** 列字段信息 */
      columns?: {
        column_name: string;
        data_type: "string" | "number" | "boolean";
      }[];
      /** geojson信息 */
      summary?: Summary | null;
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
    originLayer?: any;
  };

  export type LegendImage = string;

  export type LegendColor =
    | string
    | {
        a?: number;
        b: number;
        g: number;
        r: number;
      };
  export type PointLegend = {
    type: "point";
    id?: string;
    paint: {
      "circle-color": LegendColor;
      "circle-radius"?: number;
      "circle-stroke-color"?: LegendColor;
      "circle-stroke-width"?: number;
    };
    desc: string;
  };

  export type LineLegend = {
    type: "line";
    id?: string;
    paint: {
      "line-color": LegendColor;
      "line-width"?: number;
      /**
       * 虚线长度, 范围0-10
       */
      "line-dasharray"?: number;
    };
    desc: string;
  };

  export type PolygonLegend = {
    type: "polygon";
    id?: string;
    paint: {
      "fill-color": LegendColor;
      "fill-outline-color"?: LegendColor;
      "fill-outline-width"?: number;
      "fill-pattern"?: LegendImage;
    };
    desc: string;
  };

  export type IconLegend = {
    type: "icon";
    id?: string;
    paint: {
      "icon-image": LegendImage;
      "icon-color"?: LegendColor;
      "icon-size"?: number;
    };
    desc: string;
  };

  export type ColorBarLegend = {
    type: "colorBar";
    id?: string;
    paint: {
      /** [间隔点, 颜色, ?描述] */
      colors: ([number, string] | [number, string, string | undefined])[];
      max: number;
      min: number;
      type: "discrete" | "continuous";
    };
    desc: {
      min: string | number;
      max: string | number;
    };
  };
  export type CustomLegendItem =
    | PointLegend
    | LineLegend
    | PolygonLegend
    | IconLegend
    | ColorBarLegend;

  export type LayerLegend = {
    name?: string;
    tip?: string;
    /** 是否覆盖自动生成的图例 */
    cover?: boolean;
    legends: CustomLegendItem[];
  };

  export type Terrain = (TerrainManager.LoaderDatas | {}) & {
    id: number | string;
    type?: string;
    url?: string | Resource;
    layerName?: string;
    image?: string;
  };
}

import type { AmapLayerItem } from "@/utils/EarthPlugins/plugin-amap-loader";
import type { GeoJsonLayerItem } from "@/utils/EarthPlugins/plugin-geojson-loader";
import type { Summary } from "@/utils/EarthPlugins/plugin-geojson-loader/func";
import type { TIFFLayerItem } from "@/utils/EarthPlugins/plugin-tiff-loader";
import type {
  TMSLayerItem,
  WMSLayerItem,
  WMTSLayerItem,
} from "@/utils/EarthPlugins/recommend-plugins/index";
import type { GeoJsonDataSource } from "cesium";
import type {
  EntityStyle,
  GeoJsonCommonStyle,
  GeoJsonLineStyle,
  GeoJsonMixStyle,
  GeoJsonPointStyle,
  GeoJsonPolygonStyle,
} from "cesium-extends";
import type { MapVDataSet, MapVOptions } from "cesium-mapv";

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
    /** 真实图层名，wms、wmts、cog、pbf等加载方式需要此字段，不填则取layerName，两者可能不一致 */
    sourceLayer?: string;
    /** 用于存放自定义图例的字段 */
    customLegend?: LayerLegend;
    image?: string | null;
  }
  export type TMSLegend = {
    type: "polygon" | "line" | "point";
    color: string;
    name: string;
  }[];
  export type LoaderInfo = {
    /** 'EPSG:4326' | 'EPSG:3857'，默认为3857 */
    srs?: string;
    minimumLevel?: number;
    maximumLevel?: number;
    /** wmts 服务所需字段 */
    style?: string;
    tileMatrixSetID?: string;
    tileMatrixLabels?: string[];
    format?: string;
  };
  /**
   * 栅格图层元数据格式
   */
  export type RasterLayerItem = {
    method: "wms" | "wmts" | "tms" | "amap" | "arcgis" | "pic";
    layerType?: "raster" | "ogc";
    /** 是否添加鉴权 */
    addTgt?: boolean;
    /** TMS图层图例 */
    legend?: TMSLegend;
    loaderinfo?: LoaderInfo;
    renderOptions?: RasterOptions;
  } & BasicLayer;
  /**
   * geojson分类型的渲染配置
   */
  export type GeoJsonOptions =
    | {
        geoJsonType?: "point";
        renderOptions?: GeoJsonCommonStyle & GeoJsonPointStyle;
      }
    | {
        geoJsonType?: "line";
        renderOptions?: GeoJsonCommonStyle & GeoJsonLineStyle;
      }
    | {
        geoJsonType?: "polygon";
        renderOptions?: GeoJsonCommonStyle & GeoJsonPolygonStyle;
      }
    | {
        geoJsonType?: "mix";
        renderOptions?: GeoJsonCommonStyle & GeoJsonMixStyle;
      };
  /**
   * 以tms方式加载的矢量图层元数据格式
   */
  export type TMSVectorLayerItem = {
    method: "tms";
    layerType: "vector";
    renderOptions?: RasterOptions;
    loaderinfo?: LoaderInfo;
  } & BasicLayer;
  export type HeatOptions = {
    field?: string;
    config?: {
      /**
       * The blur factor that will be applied to all datapoints. The higher the
       * blur factor is, the smoother the gradients will be
       * Default value: 0.85
       */
      blur?: number | undefined;

      /**
       * An object that represents the gradient.
       * Syntax: {[key: number in range [0,1]]: color}
       */
      gradient?: string[];

      /**
       * The maximal opacity the highest value in the heatmap will have. (will be
       * overridden if opacity set)
       * Default value: 0.6
       */
      maxOpacity?: number | undefined;

      /**
       * The minimum opacity the lowest value in the heatmap will have (will be
       * overridden if opacity set)
       */
      minOpacity?: number | undefined;

      /**
       * A global opacity for the whole heatmap. This overrides maxOpacity and
       * minOpacity if set
       * Default value: 0.6
       */
      opacity?: number | undefined;

      /**
       * The radius each datapoint will have (if not specified on the datapoint
       * itself)
       */
      radius?: number | undefined;
    };
    autoRadius?: boolean;
  };
  /**
   * 以geojosn方式加载的矢量图层元数据格式
   */
  export type GeoJsonLayerItem = {
    /** geojson链接或对象 */
    url: string | GeoJSON.GeoJSON;
    method: "geojson" | "primitive";
    layerType?: "vector";
    cacheRenderOptions?: {
      [K in GeoJsonOptions["renderOptions"]["type"]]: GeoJsonOptions["renderOptions"]["config"];
    };
    /** 列字段信息 */
    columns?: {
      column_name: string;
      data_type: "string" | "number" | "boolean";
    }[];
    /** geojson信息 */
    summary?: {
      data: Record<string, any>[];
      flatedData: Record<string, any>[];
      type: "polygon" | "line" | "point" | "mix" | undefined;
      count: number;
      columns: string[][];
      flatedColumns: string[][];
    } | null;
    entityStyle?: EntityStyle;
    /** 如果有loadOptions, 则renderOptions在创建时失效, 适用于加载多类型的geojson */
    loadOptions?: GeoJsonDataSource.LoadOptions;
  } & GeoJsonOptions &
    Omit<BasicLayer, "url">;

  /**
   * 热力图图层元数据格式
   */
  export type HeatLayerItem = {
    /** 点geojson链接或对象 */
    url: string | GeoJSON.GeoJSON;
    method: "heat";
    layerType?: "raster";
    data?: {
      pos: number[];
      properties: Record<string, number>;
    }[];
    /** number类型字段(已拍平) */
    columns?: {
      column_name: string;
      data_type: "number";
    }[];
    valueRange?: number[];
    renderOptions?: HeatOptions;
  } & Omit<BasicLayer, "url">;

  export type MapVLayerItem = {
    /** 点geojson链接或对象 */
    url: string | GeoJSON.GeoJSON;
    data?: MapVDataSet;
    method: "mapv";
    layerType?: "raster";
    renderOptions?: MapVOptions;
  } & Omit<BasicLayer, "url">;

  export type LayerItem =
    | RasterLayerItem
    | HeatLayerItem
    | MapVLayerItem
    | TMSVectorLayerItem
    | GeoJsonLayerItem;

  export type LayerMethod = LayerItem["method"];

  export type LayerType = LayerItem["layerType"];

  export type RenderOptions = LayerItem["renderOptions"];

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
    LayerLegend?: LayerLegend;
    /** 是否开启点击查询，默认为否 */
    enableQuery?: boolean;
    split?: boolean;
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
}

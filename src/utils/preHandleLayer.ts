import { Toast } from "@douyinfe/semi-ui";
import { Resource } from "cesium";

import {
  batchAtomDetail,
  getAtomDetail,
  getDataSetDetail,
} from "@/services/search";

import { DefaultGeoJsonRenderOptions } from "./EarthPlugins/plugin-geojson-loader";
import { summaryGeoJSON } from "./EarthPlugins/plugin-geojson-loader/func";

import type { Layer } from "@/typings/layer";

export async function handleGeojson(layer: Layer.GeoJsonLayer) {
  const { url, queryParameters, headers } = layer;
  let geojson = url;
  if (typeof geojson === "string") {
    geojson = await Resource.fetchJson({
      url: geojson,
      queryParameters,
      headers,
    });
  }
  const summary = summaryGeoJSON(geojson);
  layer.url = geojson;
  layer.type = layer.type ?? summary?.type ?? "mix";
  layer.columns = summary?.columns;
  layer.summary = summary;

  if (!layer.renderOptions) {
    const renderOptions = DefaultGeoJsonRenderOptions[layer.type];
    layer.renderOptions = renderOptions;
  }
  (layer.renderOptions as any).sprite = {
    url: "./resource/mapViewPic/spriteIcon/sprite.png",
  };
  layer.method = "primitiveGeojson";
  return layer;
}

/**
 * 为不同类型的图层添加必要的属性
 * @param layer 图层元数据
 */
export default async function preHandleLayer(
  layer: Layer.Layer,
): Promise<Layer.Layer> {
  const { method } = layer;
  let newLayer: any = { ...layer };
  switch (method) {
    case "geojson":
    case "primitiveGeojson":
      newLayer = await handleGeojson(layer as any);
      break;
    case "tiff":
      newLayer = {
        ...layer,
        enablePickFeatures: true,
        renderOptions: {
          single: {
            colorScale: "jet",
          },
          resampleMethod: "bilinear",
          brightness: 1,
          alpha: 0.8,
          gamma: 1,
          saturation: 1,
          contrast: 1,
          hue: 0,
          ...layer.renderOptions,
        },
      };
      break;
    default:
      newLayer = {
        ...layer,
        enablePickFeatures: true,
        renderOptions: {
          brightness: 1,
          alpha: 1,
          gamma: 1,
          saturation: 1,
          contrast: 1,
          hue: 0,
          ...layer.renderOptions,
        },
      };
  }
  return newLayer;
}

/**
 * 为不同类型的atom数据处理成layer类型
 */
export function preHandleAtom(detailData: API.DataAtomDetailType): Layer.Layer {
  if (!detailData) {
    Toast.error("Layer loading failed");
    throw new Error("Empty detail");
  }
  const { ext } = detailData;
  const { register, baseInfo } = detailData.payload;
  const url = ext.eeData;

  const layerData = {
    id: "" + detailData.id,
    layerName: detailData.title,
    desc: detailData.desc,
    url,
    method: (register.mapProtocol ? register.mapProtocol : "").toLowerCase(),
    srs: baseInfo.coordinateReferenceSystem,
    geologicAge: Number(baseInfo.geologicAge),
    subjects: JSON.parse(detailData.subjects),
    LayerLegend: ext.legend,
  };

  /* 
  =================================================
  恢复1:5M地质图的临时方案。之后需删除。
  =================================================
   */
  if (detailData.id === 360) {
    console.log("1:5M-special-loader");
    register.mapProtocol = "TMS".toLowerCase();
    //register.mapOtherParameters = "";
    layerData.method = "TMS".toLowerCase();
    layerData.url =
      "https://carto.deep-time.org/user/globallayer_ddeworld/api/v1/map/named/tpl_9ec88ad3_02d1_4d34_9db4_932f1e8e4480/mapnik/{z}/{x}/{y}.png?version=2";
  }

  const ruleWmtsParams = () => {
    const otherParameters = JSON.parse(register.mapOtherParameters);
    const arr = Object.keys(otherParameters.requestList[1]).map(
      (item) => otherParameters.requestList[1][item].request,
    );
    const result: any = {
      style: "default",
    };
    for (const item of arr) {
      if (item) {
        const [key, value] = item.split("=");
        const realKey =
          register.mapProtocol === "WMTS"
            ? key.charAt(0).toLowerCase() + key.slice(1)
            : key.toLowerCase();
        if (value) {
          result[realKey] =
            (key === "TileMatrixLabels"
              ? JSON.parse(value)
              : decodeURIComponent(value)) ?? "";
        }
      }
    }
    return result;
  };

  let newLayerData = null;
  switch (register.mapProtocol) {
    case "WMS":
    case "WMTS":
      newLayerData = { ...layerData, ...ruleWmtsParams() };
      break;
    default:
      newLayerData = layerData;
      break;
  }
  return newLayerData;
}

/**
 * 为dataset原数据处理成可以添加的layers

 */
export function preHandleDataSet(atoms: API.DataAtomDetailType[]) {
  return atoms.map((atom) => preHandleAtom(atom));
}

/**
 * 将url上type和dataUrl转成可以添加的layer
 */

export async function preHandleUrlAtom({
  type = "geojson",
  dataUrl,
  id,
}: {
  type: string;
  dataUrl?: string;
  id?: string;
}) {
  if (type === "dataAtom" && id) {
    const atomDetail = await getAtomDetail(Number(id));
    const { data: detailData } = atomDetail.data;
    return preHandleAtom(detailData);
  } else if (type === "dataSet" && id) {
    const setDetail = await getDataSetDetail(Number(id));
    if (setDetail) {
      const { data: detailData } = setDetail.data;
      if (!detailData.ext?.childrenTotal) {
        throw new Error("Empty dataSet");
      }
      const ids = detailData.ext.children.map((item) => item.id);
      const idsData = await batchAtomDetail(ids);
      const layers = preHandleDataSet(idsData.data.data);
      const setData = {
        id: "" + detailData.id,
        name: detailData.title,
        desc: detailData.desc,
        tags: detailData.tags,
        geologicAge: [],
        layers,
        method: layers[0].method,
      };
      return setData;
    }
  } else {
    const baseInfo = {
      id: new Date().getTime().toString(),
      layerName: dataUrl,
      url: dataUrl,
      method: type,
    };
    return baseInfo;
  }
}

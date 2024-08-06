import { Resource } from "cesium";

import { request } from "./http-client";

import type { Layer } from "@/typings/layer";

/**
 * 根据时间获取古地理地图
 */
export function getGeoMapByTime(params: {
  type?: "DEM" | "BaseMap";
  start?: number;
  end?: number;
}) {
  return request<API.Template<any>>("/alpha/data-central/dataset/atom/timing", {
    method: "GET",
    params: {
      type: params.type ?? "BaseMap",
      base: +(params.start ?? 0),
      top: +(params.end ?? 0),
    },
  });
}

export async function getTerrainLayer(params?: {
  start?: number;
  end?: number;
}) {
  const layer = (
    await getGeoMapByTime({
      type: "DEM",
      ...params,
    })
  ).data;

  const terrainLayer: Layer.Terrain = {
    id: layer.id,
    layerName: layer.name,
    url: new Resource({
      url: `/alpha/map/cog/tile/{x}/{y}/{z}`,
      queryParameters: {
        index: 1,
        layerName: layer.layerServiceInfo.sourceLayer,
        LayerType: "Raster",
        owner: layer.userId,
        terrainRender: true,
        url: layer.layerServiceInfo.url.split("url=")[1],
      },
    }),
    requestVertexNormals: true,
    type: "martini",
    image:
      layer.browseGraph ??
      //"https://resource.deep-time.org
      "./resource/mapViewPic/terrain-cesium.png",
  };

  return terrainLayer;
}

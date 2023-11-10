import { GeoJsonDataSource, Resource } from "cesium";
import { renderGeoJson } from "cesium-extends";

import { LayerItem } from "@/utils/dde-earth";

import { GeoJSONTypeConvert, summaryGeoJSON } from "./func";

import type { LayerManager } from "@/utils/dde-earth";
import type { DataSource } from "cesium";
import type { GeoJsonRenderConfig } from "cesium-extends";
import type { GeoJsonType } from "./constant";

export class GeoJsonLayerItem extends LayerItem<
  GeoJsonLayerItem.Data,
  DataSource
> {
  defaultRenderOptions: undefined;
  private _type: GeoJsonType = "mix";

  get show() {
    return this.instance?.show ?? false;
  }

  set show(value: boolean) {
    if (this.instance) {
      this.instance.show = value;
      this.earth.viewer.scene.requestRender();
    }
  }

  get type() {
    return this._type;
  }

  async init(data: GeoJsonLayerItem.Data): Promise<DataSource> {
    const { url, queryParameters, headers } = data;
    let geojson = url;
    if (typeof geojson === "string") {
      geojson = await Resource.fetchJson({
        url: geojson,
        queryParameters,
        headers,
      });
    }
    const type = summaryGeoJSON(geojson)?.type ?? "mix";
    this._type = type;
    const dataSource: DataSource = await GeoJsonDataSource.load(geojson);
    const renderOptions =
      data.renderOptions ?? this.options.defaultRenderOptions[this.type];
    this.defaultRenderOptions = renderOptions;
    if (renderOptions) await renderGeoJson(dataSource, renderOptions);
    this.earth.viewer.dataSources.add(dataSource);
    return dataSource;
  }

  async render(
    options: GeoJsonLayerItem.Data["renderOptions"],
    instance = this.instance,
  ) {
    if (instance && options) renderGeoJson(instance, options);
    return instance;
  }

  remove(): boolean | Promise<boolean> {
    if (this.instance)
      return this.earth.viewer.dataSources.remove(this.instance);
    return true;
  }

  zoomTo(options: LayerItem.ZoomToOptions = {}) {
    if (this.instance) {
      this.earth.viewer.flyTo(this.instance, {
        duration: 1,
        ...options,
      });
    }
  }
}

export namespace GeoJsonLayerItem {
  export type Method = "geojson";

  export type Data = LayerManager.BaseLayer<Method, RenderOptions> & {
    url: any;
    headers?: any;
    queryParameters?: any;
  };

  export type RenderOptions = GeoJsonRenderConfig;
}

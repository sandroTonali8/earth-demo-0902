import { Form, Spin, Toast } from "@douyinfe/semi-ui";
import _ from "lodash";
import { useState } from "react";

import { useLayer } from "@/hooks/use-layer";

import styles from "../index.module.scss";

import { GeoJsonRenderFormItem } from "./GeoJsonRenderMethods";
import { RasterRenderFormItem } from "./RasterRenderMethods";
import { TIFFRenderFormItem } from "./TIFFRenderMethods";

import type { Layer } from "@/typings/layer";
import type { TIFFLayerItem } from "@/utils/EarthPlugins/plugin-tiff-loader";

type RenderMethodProps = {
  layerItem: Layer.layerManageItem;
};

/**
 * 根据数据类型生成渲染方案
 * @param props
 */
const LayerRenderMethod = ({ layerItem }: RenderMethodProps) => {
  const { renderLayer } = useLayer();
  const [rendering, setRendering] = useState(false);

  const { renderOptions, method } = layerItem.layer;

  const onValuesChange = (values: Layer.RenderOptions) => {
    if (rendering) return;
    setRendering(true);
    renderLayer(layerItem.id, values)
      .then(() => {
        setRendering(false);
      })
      .catch((e) => {
        Toast.error(e.toString());
        setRendering(false);
      });
  };

  return (
    <Spin spinning={rendering}>
      <div className={styles.paramsSetting}>
        <Form<{
          tiff?: TIFFLayerItem.RenderOptions;
          raster: Layer.RasterOptions;
        }>>
          {method === "tiff" && (
            <TIFFRenderFormItem
              imageryProvider={layerItem.layerObj.instance?.imageryProvider}
              initValue={renderOptions}
              field="tiff"
              noLabel
              onChange={(values) => {
                onValuesChange(values);
              }}
            />
          )}
          {/* {method === "geojson" && (
            <GeoJsonRenderFormItem
              geoType={layerItem.layer.renderOptions?.type}
              initValue={renderOptions}
              field="geojson"
              noLabel
              onChange={(values) => {
                onValuesChange(values);
              }}
              layer={layerItem.layer}
            />
          )} */}
          {["tiff", "tms", "wmts", "wms"].indexOf(method) > -1 && (
            <RasterRenderFormItem
              initValue={renderOptions}
              field="raster"
              noLabel
              onChange={(values, changedValues) =>
                onValuesChange(changedValues)
              }
            />
          )}
        </Form>
      </div>
    </Spin>
  );
};

export default LayerRenderMethod;

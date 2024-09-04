import { Form, Spin, Toast } from "@douyinfe/semi-ui";
import { useAtom } from "jotai";
import { useState } from "react";

import { reporterAtom } from "@/globals/reporter";

import styles from "../index.module.scss";

import { GeoJsonRenderFormItem } from "./GeoJsonRenderMethods";
import { RasterRenderFormItem } from "./RasterRenderMethods";
import { TIFFRenderFormItem } from "./TIFFRenderMethods";

import type { Layer } from "@/typings/layer";
import type { GeoJsonLayerItem } from "@/utils/EarthPlugins/plugin-geojson-loader";
import type { TIFFLayerItem } from "@/utils/EarthPlugins/plugin-tiff-loader";

type RenderMethodProps = {
  layerItem: Layer.layerManageItem;
  renderLayer: (id: string, options: any) => Promise<boolean>;
};

/**
 * 根据数据类型生成渲染方案
 * @param props
 */
const LayerRenderMethod = ({ layerItem, renderLayer }: RenderMethodProps) => {
  const [rendering, setRendering] = useState(false);
  const [reporter, setReporter] = useAtom(reporterAtom);
  const { renderOptions, method } = layerItem.layer;

  const onValuesChange = (values: Layer.RenderOptions) => {
    reporter?.sendClkEvent("search", "EarthExplorer_layerManage_paramsChange", {
      layerItem: layerItem.layerName,
      changValues: values,
    });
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
              renderOptions={renderOptions}
              field="tiff"
              noLabel
              onChange={(values) => {
                onValuesChange(values);
              }}
            />
          )}
          {["geojson", "primitiveGeojson"].indexOf(method) > -1 && (
            <GeoJsonRenderFormItem
              geoType={(layerItem.layerObj.data as GeoJsonLayerItem)?.type}
              initValue={renderOptions}
              field="geojson"
              noLabel
              onChange={(values) => {
                onValuesChange({
                  ...values,
                  sprite: {
                    //"https://resource.deep-time.org
                    url: "./resource/mapViewPic/spriteIcon/sprite.png",
                  },
                });
              }}
              layer={layerItem.layerObj.data as GeoJsonLayerItem}
            />
          )}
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

import { Form, Spin, Toast } from "@douyinfe/semi-ui";
import { useState } from "react";

import { LayerHook } from "@/hooks/use-layer";

import styles from "../index.module.scss";

import { RasterRenderFormItem } from "./RasterRenderMethods";
import { TIFFRenderFormItem } from "./TIFFRenderMethods";

import type { Layer } from "@/typings/layer";
import type { TIFFLayerItem } from "@dde-earth/plugin-tiff-loader";

type RenderMethodProps = {
  layerItem: Layer.layerManageItem;
};

/**
 * 根据数据类型生成渲染方案
 * @param props
 */
const LayerRenderMethod = ({ layerItem }: RenderMethodProps) => {
  const { renderLayer } = LayerHook.useHook();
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
        }>
          onValueChange={(values) => {
            onValuesChange({
              ...values.tiff,
              ...values.raster,
            });
          }}
        >
          {method === "tiff" && (
            <TIFFRenderFormItem
              imageryProvider={layerItem.layerObj.instance?.imageryProvider}
              initValue={renderOptions}
              field="tiff"
              noLabel
            />
          )}
          <RasterRenderFormItem
            initValue={renderOptions}
            field="raster"
            noLabel
          />
        </Form>
      </div>
    </Spin>
  );
};

export default LayerRenderMethod;

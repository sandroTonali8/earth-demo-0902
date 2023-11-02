import type { Layer } from "@/typings/layer";

/**
 * 为不同类型的图层添加必要的属性
 * @param layer 图层元数据
 */
export default async function preHandleLayer(
  layer: API.Layer,
): Promise<Layer.LayerItem | null> {
  return {
    ...layer,
    layerName: layer.name,
    method: layer.method as any,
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

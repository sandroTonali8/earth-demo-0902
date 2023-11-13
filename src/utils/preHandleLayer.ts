/**
 * 为不同类型的图层添加必要的属性
 * @param layer 图层元数据
 */
export default async function preHandleLayer(
  layer: API.Layer,
): Promise<API.Layer | null> {
  const { method } = layer;
  switch (method) {
    case "geojson":
      // eslint-disable-next-line no-case-declarations
      const style = {
        ...layer.renderOptions,
        sprite: {
          url: "https://resource.deep-time.org/resource/mapViewPic/spriteIcon/sprite",
        },
      };
      layer.renderOptions = style;
      return layer;
    default:
      return {
        ...layer,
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
}

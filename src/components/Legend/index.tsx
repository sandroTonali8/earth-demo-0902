import classNames from "classnames";
import { useMemo, useState } from "react";

import { useLayer } from "@/hooks/use-layer";
import useT from "@/hooks/use-t";

import style from "./index.module.scss";

import EditableLegendContent from "../EditableLegendContent";
import { MapColorChange } from "../VectorLegend/ColorChange";
import GeoJsonLegend from "../VectorLegend/GeoJsonLegend";
import PicLegend from "./PicLegend";

import type { Layer } from "@/typings/layer";
import type { WMSLayerItem } from "@/utils/EarthPlugins/recommend-plugins";
import type { GeoJsonColor } from "./typing";

/**
 * 返回不同类型图层的图例内容
 */
interface RenderLegendContentProps {
  layerItem: Layer.layerManageItem;
  style?: React.CSSProperties;
}
export const RenderLegendContent = (props: RenderLegendContentProps) => {
  const { layerItem, style: userStyle } = props;
  const layer = layerItem.layer;
  const { renderOptions = {}, method } = layer;

  if (method === "wms") {
    return (
      <div className={style.wmsStyle}>
        <PicLegend
          radio={0.5}
          src={`${
            layer.url
          }?service=WMS&version=1.1.1&request=GetLegendGraphic&format=image%2Fpng&sld_version=1.1.0&layer=${
            (layer as WMSLayerItem.Data).layers
          }&transparent=true&LEGEND_OPTIONS=fontSize%3A12%3BforceLabels%3Aon%3BfontAntiAliasing%3Atrue%3BlabelMargin%3A5%3Bdpi%3A182`}
        />
      </div>
    );
  }

  if (
    (method === "geojson" || method === "primitiveGeojson") &&
    layer.renderOptions
  ) {
    return (
      <GeoJsonLegend
        className={style.legendContent}
        style={{ ...userStyle, padding: 0 }}
        layerItem={layerItem}
      />
    );
  }

  return null;
};

/**
 * 返回不同多边形图例内容
 * @param type 多边形种类
 * @param color 颜色
 */
export function geometryLegend(
  type: "polygon" | "line" | "point",
  geoColor: GeoJsonColor,
) {
  const color = MapColorChange(geoColor);

  if (type === "polygon") {
    return (
      <div className={style.polygonSymbol} style={{ backgroundColor: color }} />
    );
  }
  if (type === "line") {
    return (
      <div
        className={style.lineSymbol}
        style={{ borderTop: "2px solid " + color }}
      />
    );
  }
  if (type === "point") {
    return (
      <div className={style.pointSymbol} style={{ backgroundColor: color }} />
    );
  }
  return null;
}

export const LegendContent = (props: {
  layer: Layer.layerManageItem;
  contentStyle?: React.CSSProperties;
}) => {
  const { layer, contentStyle } = props;
  const [close, setClose] = useState(false);

  const content = useMemo(() => {
    return RenderLegendContent({ layerItem: layer, style: contentStyle });
  }, [layer.layer.renderOptions]);

  const { layerName } = layer;
  const customLegend = layer.layer.LayerLegend;

  if (layer.show && (content !== null || customLegend)) {
    return (
      <div className={style.legendItem} key={layerName}>
        <h2
          className={style.title}
          title={layerName}
          style={{ color: close ? "#bbb" : "#FFF" }}
          onClick={() => setClose((val) => !val)}
        >
          {layerName}
        </h2>
        {close ? null : (
          <div>
            {content}
            <EditableLegendContent layerItem={layer} />
          </div>
        )}
      </div>
    );
  }
  return null;
};

const Legend = (props: { layers?: Layer.layerManageItem[] }) => {
  const { allLayers } = useLayer();
  const layers = props.layers ?? allLayers;

  return (
    <div className={style.legendItemContainer}>
      {layers.map((layer) => (
        <LegendContent key={layer.id} layer={layer} />
      ))}
    </div>
  );
};

export default Legend;

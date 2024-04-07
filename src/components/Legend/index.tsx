import classNames from "classnames";
import { useMemo, useState } from "react";

import { doubleEarth } from "@/globals/earth";
import { doubleLayerItemsAtom } from "@/globals/layerItems";
import { useLayer } from "@/hooks/use-layer";
import useT from "@/hooks/use-t";
import { cn } from "@/utils/shadcn";

import style from "./index.module.scss";

import EditableLegendContent from "../EditableLegendContent";
import Icons from "../Icons";
import { MapColorChange } from "../VectorLegend/ColorChange";
import GeoJsonLegend from "../VectorLegend/GeoJsonLegend";
import PicLegend from "./PicLegend";
import TiffLegend from "./TiffLegend";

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

  if (method === "tiff") {
    return <TiffLegend layerItem={layerItem} />;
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
  const t = useT("legend");

  const content = useMemo(() => {
    return RenderLegendContent({ layerItem: layer, style: contentStyle });
  }, [layer.layer.renderOptions]);

  const { layerName } = layer;
  const customLegend = layer.layer.LayerLegend;

  const iconHoverStyle =
    "cursor-pointer p-[2px] hover:bg-gray-700 hover:border-3 hover:border-semi-color-text-0 hover:rounded-md";

  if (layer.show && (content !== null || customLegend)) {
    return (
      <div className={style.legendItem} key={layerName}>
        <div
          className={cn("cursor-pointer flex items-center")}
          title={!close ? t("collapse") : t("expand")}
          style={{ color: "#FFF" }}
          onClick={() => setClose((val) => !val)}
        >
          <div
            title={layerName}
            className={cn(iconHoverStyle, "transition-all")}
          >
            <Icons.ExpandBtn
              className={cn(
                "transition-all",
                close ? style.rotateIcon : style.normalIcon,
              )}
            />
          </div>
          <span
            className="truncate text-sm"
            onClick={() => setClose((val) => !val)}
          >
            {layerName}
          </span>
        </div>

        <div
          className={classNames(style.legendItemExpand, {
            [style.open]: !close,
          })}
        >
          <EditableLegendContent layerItem={layer} />
          {content}
        </div>
      </div>
    );
  }
  return null;
};

const Legend = (props: { layers?: Layer.layerManageItem[] }) => {
  const { allLayers } = useLayer();
  const { allLayers: allDoubleLayers } = useLayer({
    earth: doubleEarth,
    atom: doubleLayerItemsAtom,
  });
  const t = useT("legend");
  const layers = props.layers ?? allLayers;
  const showRight = allDoubleLayers.filter((item) => item.show).length > 0;

  return (
    <div className={cn(style.legendItemContainer, "border-t border-[#384A54]")}>
      {showRight && (
        <div className="text-white ml-2 mt-1 font-bold">{t("left")}</div>
      )}
      {layers.map((layer) => (
        <LegendContent key={layer.id} layer={layer} />
      ))}
      {showRight && (
        <div className="text-white ml-2 mt-1 font-bold">{t("right")}</div>
      )}
      {allDoubleLayers.map((layer) => (
        <LegendContent key={layer.id} layer={layer} />
      ))}
    </div>
  );
};

export default Legend;

import classNames from "classnames";

import CircleLegend from "./CircleLegend";
import FillLegend from "./FillLegend";
import ImageLegend from "./ImageLegend";
import { LegendItem, Style2ColoredLegend } from "./LegendComponent";
import LineLegend from "./LineLegend";

import "./index.module.scss";

import useT from "@/hooks/use-t";

import StretchLegend from "../Legend/StretchLegend";

import type { Layer } from "@/typings/layer";
import type { PrimitiveGeojsonLayerItem } from "@/utils/EarthPlugins/plugin-geojson-loader/PrimitiveGeoJsonLayerItem";
import type { EntityStyle, GeoJsonRenderConfig } from "cesium-extends";
import type { CSSProperties } from "react";

const GeneratedLegend = (props: {
  layerName: string;
  entityStyle?: EntityStyle;
}) => {
  const t = useT("map.legend");
  const { layerName, entityStyle } = props;
  if (!entityStyle) return null;

  const { type, custom, paint } = entityStyle;

  if (type === "point") {
    const { layout, cylinder } = entityStyle;
    const imageCustom = custom?.image?.custom;

    if (layout && !custom?.image) {
      return (
        <LegendItem
          key={layerName}
          legend={
            <ImageLegend
              paint={{
                "icon-color": layout.color,
                "icon-image": layout.image as string,
                "icon-size": layout.height,
              }}
            />
          }
          desc={layerName}
        />
      );
    }

    if (cylinder) {
      return (
        <Style2ColoredLegend
          key={layerName}
          Component={CircleLegend}
          comProps={{
            diameter: true,
          }}
          colorField="circle-color"
          custom={custom?.material?.custom as any}
          layerName={layerName}
          paint={{
            "circle-color": cylinder.material,
            "circle-radius": cylinder.topRadius,
            "circle-stroke-color": cylinder.outlineColor,
            "circle-stroke-width": cylinder.outlineWidth,
          }}
        />
      );
    }

    if (paint && custom?.pixelSize) {
      const colorValues = custom.color?.custom;
      const colorCount = colorValues?.length;

      const maxSize = custom.pixelSize.custom
        ? Math.max(
            ...custom.pixelSize.custom.map((item) => +(item.value ?? 0)),
          ) + (paint?.outlineWidth ?? 0)
        : 5;

      return (
        <>
          {custom.pixelSize.custom?.map((item, index) => {
            const image = imageCustom?.[index].value;
            const color = colorCount
              ? colorValues[index % colorCount].value
              : paint.color;
            return (
              <LegendItem
                key={item.label + index.toString()}
                legend={
                  image ? (
                    <ImageLegend
                      paint={{
                        "icon-image": image,
                        "icon-size": item.value,
                        "icon-color": color,
                      }}
                    />
                  ) : (
                    <CircleLegend
                      paint={{
                        "circle-radius": item.value,
                        "circle-color": color,
                        "circle-stroke-color": paint.outlineColor,
                        "circle-stroke-width": paint.outlineWidth,
                      }}
                      diameter
                    />
                  )
                }
                style={{
                  gridTemplateColumns: `${maxSize < 15 ? 15 : maxSize}px 1fr`,
                }}
                desc={item.label}
              />
            );
          })}
        </>
      );
    }

    if (paint && custom?.color) {
      return (
        <>
          {custom.color.custom?.map((item, index) => {
            const image = imageCustom?.[index].value;

            return (
              <LegendItem
                key={item.label + index.toString()}
                legend={
                  image ? (
                    <ImageLegend
                      paint={{
                        "icon-image": image,
                        "icon-size": paint.pixelSize,
                        "icon-color": item.value,
                      }}
                    />
                  ) : (
                    <CircleLegend
                      paint={{
                        "circle-color": item.value,
                        "circle-radius": paint.pixelSize,
                        "circle-stroke-color": paint.outlineColor,
                        "circle-stroke-width": paint.outlineWidth,
                      }}
                      diameter
                    />
                  )
                }
                desc={item.label}
              />
            );
          })}
        </>
      );
    }

    if (paint) {
      return (
        <Style2ColoredLegend
          key={layerName}
          Component={CircleLegend}
          comProps={{
            diameter: true,
          }}
          colorField="circle-color"
          custom={custom?.color?.custom as any}
          layerName={layerName}
          paint={{
            "circle-color": paint.color,
            "circle-radius": paint.pixelSize,
            "circle-stroke-color": paint.outlineColor,
            "circle-stroke-width": paint.outlineWidth,
          }}
        />
      );
    }
  }

  if (type === "line") {
    return (
      <Style2ColoredLegend
        key={layerName}
        Component={LineLegend}
        colorField="line-color"
        custom={custom?.material?.custom as any}
        layerName={layerName}
        paint={{
          "line-color": paint.material,
          "line-width": paint.width,
        }}
      />
    );
  }

  if (type === "polygon") {
    return (
      <Style2ColoredLegend
        key={layerName}
        Component={FillLegend}
        colorField="fill-color"
        custom={custom?.material?.custom as any}
        layerName={layerName}
        paint={{
          "fill-color": paint.material,
          "fill-outline-color": paint.outlineColor,
          "fill-outline-width": paint.outlineWidth,
        }}
      />
    );
  }

  if (type === "mix") {
    return (
      <>
        {paint.markerSymbol ? (
          <LegendItem
            key={layerName}
            legend={
              <ImageLegend
                paint={{
                  "icon-image": paint.markerSymbol as string,
                  "icon-size": paint.markerSize,
                }}
              />
            }
            desc={"symbol"}
          />
        ) : (
          <LegendItem
            legend={
              <CircleLegend
                paint={{
                  "circle-radius": paint.markerSize,
                  "circle-color": paint.markerColor,
                  "circle-stroke-color": paint.stroke,
                  "circle-stroke-width": paint.strokeWidth,
                }}
                diameter
              />
            }
            desc={t("point")}
          />
        )}
        <LegendItem
          legend={
            <LineLegend
              paint={{
                "line-color": paint.fill,
                "line-width": paint.strokeWidth,
              }}
            />
          }
          desc={t("line")}
        />
        <LegendItem
          legend={
            <FillLegend
              paint={{
                "fill-color": paint.fill,
                "fill-outline-color": paint.stroke,
                "fill-outline-width": paint.strokeWidth,
              }}
            />
          }
          desc={t("polygon")}
        />
      </>
    );
  }

  return null;
};

export interface GeoJsonLegendProps {
  layerItem: Layer.layerManageItem;
  className?: string;
  style?: CSSProperties;
}
const GeoJsonLegend: React.FC<GeoJsonLegendProps> = (props) => {
  const t = useT("map.legend");
  const { layerItem, className, style: userStyle } = props;
  const { layerName } = layerItem;
  const filed = layerItem.layer.renderOptions?.config?.field;
  const entityStyle = (layerItem.layerObj as PrimitiveGeojsonLayerItem)
    .entityStyle;

  return (
    <div className={classNames("vector-legend", className)} style={userStyle}>
      {!!filed && (
        <div className="text-sm font-bold my-1 break-words overflow-hidden">
          <span className="mx-2">{t("Field")}: </span> <span>{filed}</span>{" "}
        </div>
      )}
      <GeneratedLegend layerName={layerName} entityStyle={entityStyle} />
      {entityStyle?.type === "point" &&
        entityStyle.cluster?.colorBar &&
        entityStyle.cluster?.enable && (
          <div className="cluster-legend">
            <h4>{t("cluster")}</h4>
            <StretchLegend
              colorBar={{
                colors: entityStyle.cluster.colorBar.map((color, index) => {
                  const maxNum = entityStyle.cluster?.maxNum;
                  const colorBar = entityStyle.cluster?.colorBar;
                  if (!maxNum || !colorBar) return [index, color];

                  const num = ~~((index / colorBar.length) * maxNum);

                  return [index, color, num.toFixed(0)];
                }),
                min: 0,
                max: entityStyle.cluster.colorBar.length,
                type: "discrete",
              }}
            />
          </div>
        )}
    </div>
  );
};

export default GeoJsonLegend;

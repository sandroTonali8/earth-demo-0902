import classNames from "classnames";

import CircleLegend from "./CircleLegend";
import { SectionTranslate } from "./Expression";
import FillLegend from "./FillLegend";

import "./index.module.scss";

import { LegendItem, Style2ColoredLegend } from "./LegendComponent";
import LineLegend from "./LineLegend";
import SymbolLegend from "./SymbolLegend";

import type { Layer } from "@/typings/layer";
import type { CSSProperties } from "react";

export interface PbfLegendProps {
  layerItem: any;
  className?: string;
  style?: CSSProperties;
  vectorStyle: {
    sprite?: string;
    layers?: {
      id?: string;
      paint: any;
      layout: any;
    }[];
  };
}

const PbfLegend = (props: PbfLegendProps) => {
  const { layerItem, className, style: userStyle, vectorStyle } = props;
  const { layerName } = layerItem;
  const type = layerItem.renderOptions?.type;

  if (!vectorStyle) return null;

  return (
    <div className={classNames("vector-legend", className)} style={userStyle}>
      {(vectorStyle?.layers ?? []).map((layer: any, layerIndex) => {
        if (layer.type === "circle" && layer.paint) {
          if (type === "bubble") {
            const colorValues = SectionTranslate(layer.paint["circle-color"]);
            const radiusValues = SectionTranslate(layer.paint["circle-radius"]);
            const maxSize = radiusValues
              ? Math.max(...radiusValues.map((item) => +item.value)) +
                layer.paint["circle-stroke-width"]
              : 5;
            return radiusValues?.map((item, index) => (
              <LegendItem
                key={layerIndex.toString() + item.label + index.toString()}
                legend={
                  <CircleLegend
                    paint={{
                      ...layer.paint,
                      "circle-radius": item.value,
                      "circle-color":
                        colorValues?.[index % colorValues.length].value ??
                        layer.paint?.["circle-color"],
                    }}
                  />
                }
                style={{
                  gridTemplateColumns: `${
                    (maxSize < 15 ? 15 : maxSize) * 2
                  }px 1fr`,
                }}
                desc={item.label}
              />
            ));
          }
          return (
            <Style2ColoredLegend
              key={layerIndex.toString() + layerName}
              type={type}
              Component={CircleLegend}
              colorField="circle-color"
              layerName={layer.id ?? layerName}
              paint={layer.paint}
            />
          );
        }

        if (layer.type === "line" && layer.paint) {
          return (
            <Style2ColoredLegend
              key={layerIndex.toString() + layerName}
              type={type}
              Component={LineLegend}
              colorField="line-color"
              layerName={layer.id ?? layerName}
              paint={layer.paint}
            />
          );
        }

        if (layer.type === "fill" && layer.paint) {
          return (
            <Style2ColoredLegend
              key={layerIndex.toString() + layerName}
              type={type}
              comProps={{
                sprite: vectorStyle.sprite,
              }}
              Component={FillLegend}
              colorField="fill-color"
              layerName={layer.id ?? layerName}
              paint={layer.paint}
            />
          );
        }

        if (
          layer.type === "symbol" &&
          layer.layout?.["icon-image"] &&
          vectorStyle.sprite &&
          layer.paint
        ) {
          return (
            <LegendItem
              key={layerIndex.toString() + layer.id}
              legend={
                <SymbolLegend
                  sprite={vectorStyle.sprite}
                  layout={layer.layout}
                  paint={layer.paint}
                />
              }
              desc={layer.id ?? layerName}
            />
          );
        }
        return null;
      })}
    </div>
  );
};

export default PbfLegend;

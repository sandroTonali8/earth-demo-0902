import type { RenderConfigOptionType } from "@/pages/home/components/VectorRender/typing";
import type { Layer } from "@/typings/layer";

export const PointLegendOptions: RenderConfigOptionType<
  Layer.PointLegend["paint"]
> = {
  key: "point",
  form: [
    {
      key: "circle-color",
      type: "color",
      label: "map.pbf.point.color",
    },
    {
      key: "circle-radius",
      label: "map.pbf.point.size",
      type: "number",
      step: 0.1,
      range: [1, 20],
    },
    {
      key: "circle-stroke-color",
      label: "map.pbf.strokeColor",
      type: "color",
    },
    {
      key: "circle-stroke-width",
      label: "map.pbf.strokeWidth",
      type: "number",
      step: 0.1,
      range: [0, 10],
    },
  ],
  initialValues: {
    "circle-color": { r: 252, g: 76, b: 2, a: 1 },
    "circle-radius": 5,
    "circle-stroke-color": { r: 255, g: 255, b: 255, a: 1 },
    "circle-stroke-width": 1,
  },
};

export const LineLegendOptins: RenderConfigOptionType<
  Layer.LineLegend["paint"]
> = {
  key: "line",
  form: [
    {
      key: "line-color",
      label: "map.pbf.lineColor",
      type: "color",
    },
    {
      key: "line-width",
      label: "map.pbf.lineWidth",
      type: "number",
      step: 1,
      range: [1, 10],
    },
    {
      key: "line-dasharray",
      label: "map.pbf.dashLength",
      type: "number",
      step: 1,
      range: [0, 9],
    },
  ],
  initialValues: {
    "line-color": { r: 252, g: 76, b: 2, a: 1 },
    "line-width": 2,
    "line-dasharray": 0,
  },
};

export const PolygonLegendOptions: RenderConfigOptionType<
  Layer.PolygonLegend["paint"]
> = {
  key: "polygon",
  form: [
    {
      key: "fill-color",
      label: "map.pbf.color",
      type: "color",
    },
    {
      key: "fill-pattern",
      label: "map.pbf.pattern",
      type: "imageSelect",
      relation: ["fill-type", "texture"],
    },
    {
      key: "fill-outline-color",
      label: "map.pbf.outlineColor",
      type: "color",
    },
    {
      key: "fill-outline-width",
      label: "map.pbf.outlineWidth",
      type: "number",
      step: 0.1,
      range: [0, 10],
    },
  ],
  initialValues: {
    "fill-color": { r: 252, g: 76, b: 2, a: 1 },
    "fill-outline-color": { r: 255, g: 255, b: 255, a: 0 },
    "fill-outline-width": 2,
  },
};

export const IconLegendOptions: RenderConfigOptionType<
  Layer.IconLegend["paint"]
> = {
  key: "icon",
  form: [
    {
      key: "icon-image",
      type: "imageSelect",
      label: "map.pbf.icon",
    },
    {
      key: "icon-color",
      type: "color",
      label: "map.pbf.point.color",
      default: "white",
    },
    {
      key: "icon-size",
      label: "map.pbf.point.size",
      type: "number",
      step: 0.1,
      range: [1, 20],
    },
  ],
  initialValues: {
    "icon-image": "",
    "icon-size": 5,
  },
};

export default {
  point: PointLegendOptions,
  line: LineLegendOptins,
  polygon: PolygonLegendOptions,
  icon: IconLegendOptions,
};

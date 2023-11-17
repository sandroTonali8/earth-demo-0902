import type {
  RenderConfigOptionType,
  RenderConfigType,
} from "@/pages/home/components/VectorRender/typing";
import type { GeoJsonMixStyle } from "cesium-extends";

export const MixSingleOption: RenderConfigOptionType<
  GeoJsonMixStyle["config"]
> = {
  key: "fill",
  label: "fill",
  form: [
    {
      field: "fill",
      label: "color",
      type: "color",
    },
    {
      field: "label-type",
      label: "labelType",
      type: "radio",
      options: [
        {
          label: "vector",
          value: "vector",
        },
        {
          label: "icon",
          value: "icon",
        },
      ],
      default: "vector",
    },
    {
      field: "markerSymbol",
      label: "icon",
      type: "imageSelect",
      relation: ["label-type", "icon"],
    },
    {
      field: "markerColor",
      label: "point-color",
      type: "color",
    },
    {
      field: "markerSize",
      label: "point-size",
      type: "number",
      step: 0.1,
      range: [1, 20],
    },
    {
      field: "stroke",
      label: "strokeColor",
      type: "color",
    },
    {
      field: "strokeWidth",
      label: "strokeWidth",
      type: "number",
      step: 0.1,
      range: [0, 10],
    },
  ],
  initialValues: {
    "label-type": "vector",
    fill: { r: 252, g: 76, b: 2, a: 1 },
    markerColor: { r: 252, g: 76, b: 2, a: 1 },
    stroke: { r: 255, g: 255, b: 255, a: 1 },
    strokeWidth: 1,
    markerSize: 5,
  },
};

const MixRenderConfig: RenderConfigType[] = [
  {
    key: "single",
    title: "singleRender",
    pic: "https://resource.deep-time.org/resource/mapViewPic/pbf-polygon-single.png",
    option: MixSingleOption,
  },
];

export default MixRenderConfig;

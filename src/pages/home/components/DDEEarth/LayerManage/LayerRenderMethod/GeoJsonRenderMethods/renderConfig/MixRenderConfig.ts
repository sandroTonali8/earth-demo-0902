import type {
  GeoJsonMixStyle,
  RenderConfigOptionType,
  RenderConfigType,
} from "./typing";

export const MixSingleOption: RenderConfigOptionType<
  GeoJsonMixStyle["config"]
> = {
  key: "fill",
  label: "fill",
  form: [
    {
      key: "fill",
      label: "color",
      type: "color",
    },
    {
      key: "label-type",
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
      key: "markerSymbol",
      label: "icon",
      type: "imageSelect",
      relation: ["label-type", "icon"],
    },
    {
      key: "markerColor",
      label: "point-color",
      type: "color",
    },
    {
      key: "markerSize",
      label: "point-size",
      type: "number",
      step: 0.1,
      range: [1, 20],
    },
    {
      key: "stroke",
      label: "strokeColor",
      type: "color",
    },
    {
      key: "strokeWidth",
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

import { DefaultColor } from "./ConstantEnum";

import type {
  PointBubbleStyle,
  PointCommonOptions,
  PointHeightStyle,
  PointSectionStyle,
  PointSingleStyle,
  PointValueStyle,
  RenderConfigFormType,
  RenderConfigOptionType,
  RenderConfigType,
} from "./typing";

const commonForm: RenderConfigFormType<PointCommonOptions>[] = [
  {
    key: "circle-stroke-color",
    label: "strokeColor",
    type: "color",
  },
  {
    key: "circle-stroke-width",
    label: "strokeWidth",
    type: "number",
    step: 0.1,
    range: [0, 10],
  },
];

const PointInitialConfig: PointCommonOptions = {
  "circle-stroke-color": { r: 255, g: 255, b: 255, a: 1 },
  "circle-stroke-width": 1,
  opacity: 1,
};

export const PointSingleOption: RenderConfigOptionType<
  PointSingleStyle["config"]
> = {
  key: "label",
  label: "label",
  form: [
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
      key: "color",
      label: "point-color",
      type: "color",
    },
    {
      key: "icon-image",
      label: "icon",
      type: "imageSelect",
      relation: ["label-type", "icon"],
    },
    {
      key: "label-size",
      label: "point-size",
      type: "number",
      step: 0.1,
      range: [1, 50],
    },
    ...commonForm,
  ],
  initialValues: {
    "label-type": "vector",
    color: { r: 252, g: 76, b: 2, a: 1 },
    "label-size": 10,
    ...PointInitialConfig,
  },
};

export const PointSectionOption: RenderConfigOptionType<
  PointSectionStyle["config"]
> = {
  key: "section",
  label: "section",
  form: [
    {
      key: "field",
      label: "field",
      type: "fieldSelectNumber",
    },
    {
      key: "section-type",
      label: "sectionType",
      type: "select",
      options: [
        {
          label: "natural",
          value: "natural",
        },
        {
          label: "average",
          value: "average",
        },
      ],
    },
    {
      key: "color",
      label: "point-color",
      type: "colorBar",
      custom: ["field", "section-type"],
    },
    {
      key: "label-size",
      label: "point-size",
      type: "number",
      step: 0.1,
      range: [1, 50],
    },
    {
      key: "opacity",
      label: "opacity",
      type: "number",
      step: 0.01,
      range: [0, 1],
    },
    ...commonForm,
  ],
  initialValues: {
    field: "",
    "section-type": "natural",
    color: [DefaultColor],
    "label-size": 10,
    ...PointInitialConfig,
  },
};

export const PointValueOption: RenderConfigOptionType<
  PointValueStyle["config"]
> = {
  key: "label",
  label: "label",
  form: [
    {
      key: "field",
      label: "field",
      type: "fieldSelect",
    },
    {
      key: "color",
      label: "point-color",
      type: "colorBar",
      custom: ["field"],
    },
    {
      key: "label-size",
      label: "point-size",
      type: "number",
      step: 0.1,
      range: [1, 50],
    },
    {
      key: "opacity",
      label: "opacity",
      type: "number",
      step: 0.01,
      range: [0, 1],
    },
    ...commonForm,
  ],
  initialValues: {
    field: "",
    color: [DefaultColor],
    "label-size": 10,
    ...PointInitialConfig,
  },
};

export const PointBubbleOption: RenderConfigOptionType<
  PointBubbleStyle["config"]
> = {
  key: "bubble",
  label: "point-bubble",
  form: [
    {
      key: "field",
      label: "field",
      type: "fieldSelectNumber",
    },
    {
      key: "section-type",
      label: "sectionType",
      type: "select",
      options: [
        {
          label: "natural",
          value: "natural",
        },
        {
          label: "average",
          value: "average",
        },
        {
          label: "auto",
          value: "auto",
        },
      ],
    },
    {
      key: "section-num",
      label: "sectionNum",
      type: "number",
      range: [2, 20],
      step: 1,
      relation: ["section-type", ["natural", "average"]],
      delayChange: ["fill-type", "multi"],
    },
    {
      key: "label-size",
      label: "point-size",
      type: "numberRange",
      range: [2, 100],
      step: 0.1,
    },
    {
      key: "fill-type",
      label: "fill-type",
      type: "radio",
      options: [
        {
          label: "fill-single",
          value: "single",
        },
        {
          label: "fill-multi",
          value: "multi",
        },
      ],
      default: "single",
      relation: ["section-type", ["natural", "average"]],
      delayChange: ["fill-type", "multi"],
    },
    {
      key: "color",
      label: "point-color",
      type: "color",
      relation: (values) =>
        values["fill-type"] === "single" || values["section-type"] === "auto",
    },
    {
      key: "colors",
      label: "point-color",
      type: "colorBar",
      custom: ["field", "section-type"],
      relation: (values) =>
        values["fill-type"] === "multi" && values["section-type"] !== "auto",
      colorNums: "section-num",
    },
    {
      key: "opacity",
      label: "opacity",
      type: "number",
      step: 0.01,
      range: [0, 1],
      relation: ["fill-type", "multi"],
    },
    ...commonForm,
  ],
  initialValues: {
    field: "",
    "section-type": "natural",
    "section-num": 3,
    "label-size": [10, 40],
    "fill-type": "single",
    color: { r: 252, g: 76, b: 2, a: 1 },
    colors: [DefaultColor],
    ...PointInitialConfig,
  },
};

export const PointHeightOption: RenderConfigOptionType<
  PointHeightStyle["config"]
> = {
  key: "heightRender",
  label: "heightRender",
  form: [
    {
      key: "field",
      label: "valueField",
      type: "fieldSelectNumber",
    },
    {
      key: "section-type",
      label: "sectionType",
      type: "select",
      options: [
        {
          label: "natural",
          value: "natural",
        },
        {
          label: "average",
          value: "average",
        },
      ],
    },
    {
      key: "color",
      label: "color",
      type: "colorBar",
      custom: ["field", "section-type"],
    },
    {
      key: "height-range",
      label: "heightRange",
      type: "numberRange",
      range: [1, 1000],
      step: 1,
    },
    {
      key: "radius-size",
      label: "point-radius",
      type: "number",
      step: 1,
      range: [1, 20],
    },
    {
      key: "opacity",
      label: "opacity",
      type: "number",
      step: 0.01,
      range: [0, 1],
    },
  ],
  initialValues: {
    field: "",
    "section-type": "natural",
    "height-range": [1, 500],
    color: [DefaultColor],
    "radius-size": 5,
    opacity: 1,
  },
};

const PointRenderConfig: RenderConfigType[] = [
  {
    key: "single",
    title: "point-singleRender",
    pic: "https://resource.deep-time.org/resource/mapViewPic/pbf-point-single.png",
    option: PointSingleOption,
  },
  {
    key: "section",
    title: "point-sectionRender",
    needColumnType: "number",
    pic: "https://resource.deep-time.org/resource/mapViewPic/pbf-point-section.png",
    enable: ["number"],
    option: PointSectionOption,
  },
  {
    key: "value",
    title: "point-valueRender",
    pic: "https://resource.deep-time.org/resource/mapViewPic/pbf-point-value.png",
    option: PointValueOption,
  },
  {
    key: "bubble",
    title: "point-bubbleRender",
    needColumnType: "number",
    pic: "https://resource.deep-time.org/resource/mapViewPic/pbf-point-bubble.png",
    option: PointBubbleOption,
  },
  {
    key: "height",
    title: "heightRender",
    needColumnType: "number",
    pic: "https://resource.deep-time.org/resource/mapViewPic/pbf-point-section.png",
    option: PointHeightOption,
  },
];

export default PointRenderConfig;

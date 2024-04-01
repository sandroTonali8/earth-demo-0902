import { DefaultColor } from "./ConstantEnum";

import type {
  RenderConfigFormType,
  RenderConfigOptionType,
  RenderConfigType,
} from "@/components/VectorRender/typing";
import type {
  PolygonCommonOptions,
  PolygonHeightStyle,
  PolygonSectionStyle,
  PolygonSingleStyle,
  PolygonValueStyle,
} from "cesium-extends";

const PolygonCommonConfig: RenderConfigFormType<PolygonCommonOptions>[] = [
  {
    field: "outline-color",
    label: "outlineColor",
    type: "color",
  },
  {
    field: "outline-width",
    label: "outlineWidth",
    type: "number",
    step: 0.1,
    range: [0, 10],
  },
  {
    field: "opacity",
    label: "opacity",
    type: "number",
    step: 0.01,
    range: [0, 1],
  },
];

const PolygonInitialConfig: PolygonCommonOptions = {
  "outline-color": { r: 255, g: 255, b: 255, a: 0.8 },
  "outline-width": 2,
  opacity: 1,
};

export const PolygonSingleOption: RenderConfigOptionType<
  PolygonSingleStyle["config"]
> = {
  key: "fill",
  label: "fill",
  form: [
    {
      field: "color",
      label: "color",
      type: "color",
    },
    {
      field: "outline-color",
      label: "outlineColor",
      type: "color",
    },
    {
      field: "outline-width",
      label: "outlineWidth",
      type: "number",
      step: 0.1,
      range: [0, 10],
    },
  ],
  initialValues: {
    color: { r: 252, g: 76, b: 2, a: 1 },
    ...PolygonInitialConfig,
  },
};

export const PolygonSectionOption: RenderConfigOptionType<
  PolygonSectionStyle["config"]
> = {
  key: "section",
  label: "section",
  form: [
    {
      field: "field",
      label: "field",
      type: "fieldSelectNumber",
    },
    {
      field: "section-type",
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
      field: "color",
      label: "color",
      type: "colorBar",
      custom: ["field", "section-type"],
    },
    ...PolygonCommonConfig,
  ],
  initialValues: {
    field: "",
    "section-type": "natural",
    color: [DefaultColor],
    ...PolygonInitialConfig,
  },
};

export const PolygonValueOption: RenderConfigOptionType<
  PolygonValueStyle["config"]
> = {
  key: "fill",
  label: "fill",
  form: [
    {
      field: "field",
      label: "valueField",
      type: "fieldSelect",
    },
    {
      field: "color",
      label: "color",
      type: "colorBar",
      custom: ["field"],
    },
    ...PolygonCommonConfig,
  ],
  initialValues: {
    field: "",
    color: [DefaultColor],
    ...PolygonInitialConfig,
  },
};

export const PolygonHeightOption: RenderConfigOptionType<
  PolygonHeightStyle["config"]
> = {
  key: "heightRender",
  label: "heightRender",
  form: [
    {
      field: "field",
      label: "valueField",
      type: "fieldSelectNumber",
    },
    {
      field: "section-type",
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
      field: "color",
      label: "color",
      type: "colorBar",
      custom: ["field", "section-type"],
    },
    {
      field: "height-range",
      label: "heightRange",
      type: "numberRange",
      range: [0, 1000],
      step: 1,
    },
    ...PolygonCommonConfig,
  ],
  initialValues: {
    field: "",
    "section-type": "natural",
    "height-range": [0, 500],
    color: [DefaultColor],
    ...PolygonInitialConfig,
  },
};

const PolygonRenderConfig: RenderConfigType[] = [
  {
    key: "single",
    title: "singleRender",
    //pic: "https://resource.deep-time.org/resource/mapViewPic/pbf-polygon-single.png",
    pic: "../../../../../../../public/pbf-polygon-single.png",
    option: PolygonSingleOption,
  },
  {
    key: "section",
    title: "sectionRender",
    needColumnType: "number",
    pic: "https://resource.deep-time.org/resource/mapViewPic/pbf-polygon-section.png",
    enable: ["number"],
    option: PolygonSectionOption,
  },
  {
    key: "value",
    title: "valueRender",
    pic: "https://resource.deep-time.org/resource/mapViewPic/pbf-polygon-value.png",
    option: PolygonValueOption,
  },
  {
    key: "height",
    title: "heightRender",
    needColumnType: "number",
    pic: "https://resource.deep-time.org/resource/mapViewPic/pbf-polygon-section.png",
    enable: ["number"],
    option: PolygonHeightOption,
  },
];

export default PolygonRenderConfig;

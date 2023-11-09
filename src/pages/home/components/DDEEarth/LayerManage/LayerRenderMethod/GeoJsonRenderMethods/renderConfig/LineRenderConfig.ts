import { DefaultColor } from "./ConstantEnum";

import type {
  LineCommonOptions,
  LineSectionStyle,
  LineSingleStyle,
  LineValueStyle,
  RenderConfigFormType,
  RenderConfigOptionType,
  RenderConfigType,
} from "./typing";

const LineCommonConfig: RenderConfigFormType<LineCommonOptions>[] = [
  {
    key: "line-width",
    label: "lineWidth",
    type: "number",
    step: 1,
    range: [1, 10],
  },
  {
    key: "opacity",
    label: "opacity",
    type: "number",
    step: 0.01,
    range: [0, 1],
  },
];

const DefaultLinecommonConfig: LineCommonOptions = {
  "line-width": 2,
  opacity: 1,
};

export const LineSingleOption: RenderConfigOptionType<
  LineSingleStyle["config"]
> = {
  key: "line",
  label: "line",
  form: [
    {
      key: "color",
      label: "lineColor",
      type: "color",
    },
    {
      key: "line-width",
      label: "lineWidth",
      type: "number",
      step: 1,
      range: [1, 10],
    },
  ],
  initialValues: {
    color: { r: 252, g: 76, b: 2, a: 1 },
    ...DefaultLinecommonConfig,
  },
};

export const LineSectionOption: RenderConfigOptionType<
  LineSectionStyle["config"]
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
      label: "color",
      type: "colorBar",
      custom: ["field", "section-type"],
    },
    ...LineCommonConfig,
  ],
  initialValues: {
    field: "",
    "section-type": "natural",
    color: [DefaultColor],
    ...DefaultLinecommonConfig,
  },
};

export const LineValueOption: RenderConfigOptionType<LineValueStyle["config"]> =
  {
    key: "line",
    label: "line",
    form: [
      {
        key: "field",
        label: "valueField",
        type: "fieldSelect",
      },
      {
        key: "color",
        label: "color",
        type: "colorBar",
        custom: ["field"],
      },
      ...LineCommonConfig,
    ],
    initialValues: {
      field: "",
      color: [DefaultColor],
      ...DefaultLinecommonConfig,
    },
  };

const LineRenderConfig: RenderConfigType[] = [
  {
    key: "single",
    title: "singleRender",
    pic: "https://resource.deep-time.org/resource/mapViewPic/pbf-line-single.png",
    option: LineSingleOption,
  },
  {
    key: "section",
    title: "sectionRender",
    needColumnType: "number",
    pic: "https://resource.deep-time.org/resource/mapViewPic/pbf-line-section.png",
    enable: ["number"],
    option: LineSectionOption,
  },
  {
    key: "value",
    title: "valueRender",
    pic: "https://resource.deep-time.org/resource/mapViewPic/pbf-line-value.png",
    option: LineValueOption,
  },
];

export default LineRenderConfig;

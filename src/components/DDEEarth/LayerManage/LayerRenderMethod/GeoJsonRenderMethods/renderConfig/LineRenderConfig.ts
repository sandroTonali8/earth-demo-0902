import { DefaultColor } from "./ConstantEnum";

import type {
  RenderConfigFormType,
  RenderConfigOptionType,
  RenderConfigType,
} from "@/components/VectorRender/typing";
import type {
  LineCommonOptions,
  LineSectionStyle,
  LineSingleStyle,
  LineValueStyle,
} from "cesium-extends";

const LineCommonConfig: RenderConfigFormType<LineCommonOptions>[] = [
  {
    field: "line-width",
    label: "lineWidth",
    type: "number",
    step: 1,
    range: [1, 10],
  },
  {
    field: "opacity",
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
      field: "color",
      label: "lineColor",
      type: "color",
    },
    {
      field: "line-width",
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
    //"https://resource.deep-time.org
    pic: "./resource/mapViewPic/pbf-line-single.png",
    option: LineSingleOption,
  },
  {
    key: "section",
    title: "sectionRender",
    needColumnType: "number",
    //"https://resource.deep-time.org
    pic: "./resource/mapViewPic/pbf-line-section.png",
    enable: ["number"],
    option: LineSectionOption,
  },
  {
    key: "value",
    title: "valueRender",
    //"https://resource.deep-time.org
    pic: "./resource/mapViewPic/pbf-line-value.png",
    option: LineValueOption,
  },
];

export default LineRenderConfig;

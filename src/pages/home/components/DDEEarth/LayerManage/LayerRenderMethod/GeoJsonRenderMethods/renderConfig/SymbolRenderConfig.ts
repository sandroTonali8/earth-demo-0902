import type { RenderConfigOptionType } from "@/pages/home/components/VectorRender/typing";
import type { SymbolStyle } from "cesium-extends";

export const fontFamaliyCh = [
  {
    label: "fonts.SimSun",
    value: "SimSun",
  },
  {
    label: "fonts.SimHei",
    value: "SimHei",
  },
  {
    label: "fonts.Microsoft YaHei",
    value: "Microsoft YaHei",
  },
  {
    label: "fonts.FangSong",
    value: "FangSong",
  },
  {
    label: "fonts.KaiTi",
    value: "KaiTi",
  },
  {
    label: "fonts.NSimSun",
    value: "NSimSun",
  },
  {
    label: "fonts.LiSu",
    value: "LiSu",
  },
  {
    label: "fonts.YouYuan",
    value: "YouYuan",
  },
];

export const fontFamaliyOptions = [
  {
    label: "fonts.Ariel",
    value: "Ariel",
  },
  {
    label: "fonts.Calibri",
    value: "Calibri",
  },
  {
    label: "fonts.Georgia",
    value: "Georgia",
  },
  {
    label: "fonts.Helvetica",
    value: "Helvetica",
  },
  {
    label: "fonts.Lucida Grande",
    value: "Lucida Grande",
  },
  {
    label: "fonts.sans-serif",
    value: "sans-serif",
  },
  {
    label: "fonts.Tahoma",
    value: "Tahoma",
  },
  {
    label: "fonts.Times New Roman",
    value: "Times New Roman",
  },
  {
    label: "fonts.Verdana",
    value: "Verdana",
  },
];

export const GeoJsonSymbolRenderOption: RenderConfigOptionType<SymbolStyle> = {
  key: "label",
  label: "label-label",
  form: [
    {
      field: "text-field",
      label: "label-labelField",
      type: "fieldSelect",
    },
    {
      field: "text-font",
      label: "label-textFont",
      type: "select",
      options: [...fontFamaliyOptions, ...fontFamaliyCh],
    },
    {
      field: "text-size",
      label: "label-textSize",
      type: "number",
      range: [10, 60],
      step: 1,
    },
    {
      field: "text-offsetX",
      label: "label-offsetX",
      type: "number",
      range: [-100, 100],
      step: 1,
    },
    {
      field: "text-offsetY",
      label: "label-offsetY",
      type: "number",
      range: [-100, 100],
      step: 1,
    },
    {
      field: "text-color",
      label: "label-textColor",
      type: "color",
    },
    {
      field: "text-halo-color",
      label: "label-textHaloColor",
      type: "color",
    },
    {
      field: "text-halo-width",
      label: "label-textHaloWidth",
      type: "number",
      range: [0, 5],
      step: 0.1,
    },
  ],
  initialValues: {
    "text-field": "",
    "text-font": "Arial",
    "text-size": 20,
    "text-color": { r: 255, g: 255, b: 255, a: 1 },
    "text-halo-color": { r: 0, g: 0, b: 0, a: 1 },
    "text-halo-width": 1.5,
    "text-offsetX": 0,
    "text-offsetY": -10,
  },
};

export default GeoJsonSymbolRenderOption;

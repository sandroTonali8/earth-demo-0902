import type { RenderConfigOptionType } from "@/pages/home/components/VectorRender/typing";
import type { SymbolStyle } from "cesium-extends";

export const fontFamaliyCh = [
  {
    label: "map.fonts.SimSun",
    value: "SimSun",
  },
  {
    label: "map.fonts.SimHei",
    value: "SimHei",
  },
  {
    label: "map.fonts.Microsoft YaHei",
    value: "Microsoft YaHei",
  },
  {
    label: "map.fonts.FangSong",
    value: "FangSong",
  },
  {
    label: "map.fonts.KaiTi",
    value: "KaiTi",
  },
  {
    label: "map.fonts.NSimSun",
    value: "NSimSun",
  },
  {
    label: "map.fonts.LiSu",
    value: "LiSu",
  },
  {
    label: "map.fonts.YouYuan",
    value: "YouYuan",
  },
];

export const fontFamaliyOptions = [
  {
    label: "map.fonts.Ariel",
    value: "Ariel",
  },
  {
    label: "map.fonts.Calibri",
    value: "Calibri",
  },
  {
    label: "map.fonts.Georgia",
    value: "Georgia",
  },
  {
    label: "map.fonts.Helvetica",
    value: "Helvetica",
  },
  {
    label: "map.fonts.Lucida Grande",
    value: "Lucida Grande",
  },
  {
    label: "map.fonts.sans-serif",
    value: "sans-serif",
  },
  {
    label: "map.fonts.Tahoma",
    value: "Tahoma",
  },
  {
    label: "map.fonts.Times New Roman",
    value: "Times New Roman",
  },
  {
    label: "map.fonts.Verdana",
    value: "Verdana",
  },
];

export const GeoJsonSymbolRenderOption: RenderConfigOptionType<SymbolStyle> = {
  key: "label",
  label: "map.pbf.label.label",
  form: [
    {
      field: "text-field",
      label: "map.pbf.label.labelField",
      type: "fieldSelect",
    },
    {
      field: "text-font",
      label: "map.pbf.label.textFont",
      type: "select",
      options: [...fontFamaliyOptions, ...fontFamaliyCh],
    },
    {
      field: "text-size",
      label: "map.pbf.label.textSize",
      type: "number",
      range: [10, 60],
      step: 1,
    },
    {
      field: "text-offsetX",
      label: "map.pbf.label.offsetX",
      type: "number",
      range: [-100, 100],
      step: 1,
    },
    {
      field: "text-offsetY",
      label: "map.pbf.label.offsetY",
      type: "number",
      range: [-100, 100],
      step: 1,
    },
    {
      field: "text-color",
      label: "map.pbf.label.textColor",
      type: "color",
    },
    {
      field: "text-halo-color",
      label: "map.pbf.label.textHaloColor",
      type: "color",
    },
    {
      field: "text-halo-width",
      label: "map.pbf.label.textHaloWidth",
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

import type { ClusterOptions, RenderConfigOptionType } from "./typing";

export const GeoJsonClusterRenderOption: RenderConfigOptionType<ClusterOptions> =
  {
    key: "cluster",
    label: "cluster",
    form: [
      {
        key: "enable",
        label: "cluster-enable",
        type: "radio",
        options: [
          {
            label: "true",
            value: true,
          },
          {
            label: "false",
            value: false,
          },
        ],
        default: false,
      },
      {
        key: "pixelRange",
        label: "cluster-pixelRange",
        type: "number",
        step: 1,
        range: [10, 100],
      },
      {
        key: "minimumClusterSize",
        label: "cluster-minimumClusterSize",
        type: "number",
        step: 1,
        range: [0, 10],
      },
      {
        key: "colorBar",
        label: "cluster-colorBar",
        type: "colorBar",
      },
      {
        key: "alpha",
        label: "cluster-alpha",
        type: "number",
        step: 0.1,
        range: [0, 1],
      },
      {
        key: "scale",
        label: "cluster-scale",
        type: "number",
        step: 0.1,
        range: [0, 2],
      },
      {
        key: "maxNum",
        label: "cluster-maxNum",
        type: "number",
        step: 1,
        range: [100, 10000],
      },
    ],
    initialValues: {
      enable: false,
      pixelRange: 50,
      minimumClusterSize: 2,
      alpha: 0.7,
      scale: 0.7,
      colorBar: [
        "#313695",
        "#4575b4",
        "#74add1",
        "#abd9e9",
        "#e0f3f8",
        "#ffffbf",
        "#fee090",
        "#fdae61",
        "#f46d43",
        "#d73027",
        "#a50026",
      ],
      maxNum: 1000,
    },
  };
export default GeoJsonClusterRenderOption;

import type { RenderConfigOptionType } from "@/pages/home/components/VectorRender/typing";
import type { ClusterOptions } from "cesium-extends";

export const GeoJsonClusterRenderOption: RenderConfigOptionType<ClusterOptions> =
  {
    key: "cluster",
    label: "cluster",
    form: [
      {
        field: "enable",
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
        field: "pixelRange",
        label: "cluster-pixelRange",
        type: "number",
        step: 1,
        range: [10, 100],
      },
      {
        field: "minimumClusterSize",
        label: "cluster-minimumClusterSize",
        type: "number",
        step: 1,
        range: [0, 10],
      },
      {
        field: "colorBar",
        label: "cluster-colorBar",
        type: "colorBar",
      },
      {
        field: "alpha",
        label: "cluster-alpha",
        type: "number",
        step: 0.1,
        range: [0, 1],
      },
      {
        field: "scale",
        label: "cluster-scale",
        type: "number",
        step: 0.1,
        range: [0, 2],
      },
      {
        field: "maxNum",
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

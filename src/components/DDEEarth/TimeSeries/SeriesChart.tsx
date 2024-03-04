import ReactECharts from "echarts-for-react";
import { useMemo } from "react";

import type { EChartsOption } from "echarts";

export type SeriesChartsProps = {
  data: number[][];
  title?: EChartsOption["title"];
  pieces?: {
    gt: number;
    lte?: number;
    color: string;
    label?: string;
  }[];
};

const SeriesCharts: React.FC<SeriesChartsProps> = ({ data, title, pieces }) => {
  const ChartOptions: EChartsOption = useMemo(
    () => ({
      grid: {
        right: 16,
        top: 90,
        bottom: 25,
      },
      tooltip: {
        trigger: "axis",
      },
      xAxis: {
        type: "category",
        axisLabel: {
          formatter: "{value} ma", //设置单位为元
        },
      },
      yAxis: {
        type: "value",
        scale: true,
      },
      series: [
        {
          data: data.sort((a, b) => b[0] - a[0]),
          type: "line",
          color: "#FC4C02",
          markPoint: {
            data: [
              { type: "max", name: "最大值" },
              { type: "min", name: "最小值" },
            ],
          },
          smooth: true,
        },
      ],
      visualMap: pieces
        ? {
            top: 50,
            right: 10,
            pieces,
            outOfRange: {
              color: "#999",
            },
          }
        : undefined,
      title,
    }),
    [data, title, pieces],
  );

  return <ReactECharts option={ChartOptions} style={{ height: 300 }} />;
};
export default SeriesCharts;

import * as echarts from "echarts";
import ReactECharts from "echarts-for-react";
import { useMemo } from "react";

import { generataData, initData } from "./chore";

const PerformanceCharts = ({
  data,
}: {
  data: API.ProfileMapResult["list"];
}) => {
  const ChartOptions = useMemo(() => {
    return {
      tooltip: {
        trigger: "axis",
        axisPointer: {
          type: "cross",
          lineStyle: {
            type: "dashed",
          },
        },
        extraCssText:
          "height:auto;border: none;background-color:rgba(0,0,0,0.8);color:#fff;padding: 10px;display: flex; flex-direction: column;",
        triggerOn: "mousemove", // 仅在鼠标移动时触发 Tooltip
        formatter: function () {
          if ((window as any).currentBoxInfo)
            return `name: ${(window as any).currentBoxInfo.name} </br> drop: ${
              (window as any).currentBoxInfo.dropName
            } </br> value: ${(window as any).currentBoxInfo.value} `;
        },
      },
      grid: {
        top: 0,
        left: 0,
        right: "4%",
        bottom: 0,
        containLabel: true,
      },
      xAxis: {
        type: "value",
        show: false,
      },
      yAxis: {
        type: "category",
        data: [
          "Hydrogeololgy",
          "Gravity",
          "Crustal Thickness",
          "Magmatic Rock",
          "Sediment",
          "Lithology",
        ],
        axisLabel: {
          color: "white",
          formatter: function (value: string, index: number) {
            return value;
          },
        },
      },
      series: generataData(initData()),
    };
  }, []);

  const chartEvents = useMemo(() => {
    return {
      mousemove: (info: any) => {
        (window as any).currentBoxInfo = {
          dropName: info.seriesName,
          name: info.name,
          value: info.data.effectValue,
        };
      },
      mouseout: (info: any) => {
        (window as any).currentBoxInfo = null;
      },
    };
  }, []);

  return (
    <ReactECharts
      option={ChartOptions}
      style={{
        height: 200,
      }}
      onEvents={chartEvents}
    />
  );
};

export default PerformanceCharts;

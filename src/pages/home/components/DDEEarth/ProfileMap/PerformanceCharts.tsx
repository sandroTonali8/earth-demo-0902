import * as echarts from "echarts";
import ReactECharts from "echarts-for-react";

import { colors, mockDataFun } from "./chore";

const PerformanceCharts = () => {
  const ChartOptions = {
    tooltip: {
      trigger: "axis",
      axisPointer: {
        type: "cross",
        lineStyle: {
          type: "dashed",
        },
      },
      extraCssText:
        "width:150px;height:auto;border: none;background-color:rgba(0,0,0,0.8);color:#fff;padding: 10px;display: flex; flex-direction: column;",
      triggerOn: "mousemove", // 仅在鼠标移动时触发 Tooltip
      formatter: function (params) {
        if (window.currentBoxInfo)
          return `name: ${window.currentBoxInfo.name} </br> drop: ${window.currentBoxInfo.dropName} </br> value: ${window.currentBoxInfo.value} </br> jIndex: ${window.currentBoxInfo.jIndex} `;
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
      data: ["岩性", "沉积物", "岩浆岩", "地壳厚度", "重力", "水文地质"],
      axisLabel: {
        color: "white",
        formatter: function (value: string, index: number) {
          return value;
        },
      },
    },
    series: mockDataFun(),
  };

  return (
    <ReactECharts
      option={ChartOptions}
      style={{
        height: 200,
      }}
      onEvents={{
        mousemove: (info) => {
          window.currentBoxInfo = {
            dropName: info.seriesName,
            name: info.name,
            value: info.data.effectValue,
            jIndex: info.data.jIndex,
          };
        },
        mouseout: (info) => {
          window.currentBoxInfo = null;
        },
      }}
    />
  );
};

export default PerformanceCharts;

import * as echarts from "echarts";
import ReactECharts from "echarts-for-react";
import { useAtom } from "jotai";

import { hoverIngItem } from "@/globals/profile";

import { colors, mockDataFun } from "./chore";

const PerformanceCharts = () => {
  const [{ dataIndex, seriesIndex }, setHoverIngItem] = useAtom(hoverIngItem);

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
      bottom: "3%",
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
        height: 300,
      }}
      onEvents={{
        mousemove: (info) => {
          window.currentBoxInfo = {
            dropName: info.seriesName,
            name: info.name,
            value: info.data.effectValue,
            jIndex: info.data.jIndex,
          };
          if (
            info &&
            dataIndex !== info.dataIndex &&
            seriesIndex !== info.seriesIndex
          ) {
            setHoverIngItem({
              dataIndex: info.dataIndex,
              seriesIndex: info.seriesIndex,
            });
          }
        },
        mouseout: (info) => {
          window.currentBoxInfo = null;
          setHoverIngItem({
            dataIndex: null,
            seriesIndex: null,
          });
        },
      }}
    />
  );
};

export default PerformanceCharts;

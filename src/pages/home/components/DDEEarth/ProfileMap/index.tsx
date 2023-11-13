import { fail } from "assert";
import * as echarts from "echarts";
import ReactECharts from "echarts-for-react";
import { useEffect, useMemo, useState } from "react";

import useT from "@/hooks/use-t";
import { cn } from "@/utils/shadcn";

import style from "./index.module.scss";

const ProfileMap = () => {
  // const t = useT("map.deepTimeGeo");

  const ChartOptions = useMemo(() => {
    const timeSpan = [
      `A`,
      `B`,
      `C`,
      `D`,
      `E`,
      "F",
      "G",
      "H",
      "I",
      "J",
      "K",
      "L",
      "M",
      "N",
      "O",
      "P",
      "Q",
      "R",
      "S",
      "T",
      "U",
      "V",
      "w",
      "X",
      "Y",
      "1",
      "2",
      "3",
      "4",
      "5",
      "6",
      "7",
      "8",
      "9",
      "10",
      "11",
      "12",
      "13",
      "14",
      "15",
      "16",
    ];
    const xData = timeSpan;
    const markColor = [
      `#D7AE5C`,
      `#ADD7DC`,
      `#BFDFB9`,
      `#D4347E`,
      `#D7AE5C`,
      `#ADD7DC`,
      `#BFDFC4`,
      `#D7AE5C`,
      `#F1F274`,
      `#BFDFB9`,
    ];

    const markAreaCfg = [];
    let end = "";
    markColor.forEach((color, idx) => {
      const startTime = idx === 0 ? xData[idx] : end;
      const endTime = xData[(idx + 1) * 4];
      end = endTime;
      // 色块在x轴的范围，色块颜色
      markAreaCfg.push({
        range: [startTime, endTime],
        color: color,
      });
    });

    const options = {
      backgroundColor: "#414B4E",
      tooltip: {
        trigger: "axis",
      },
      grid: {
        left: 0,
        right: 0,
        top: 32,
        bottom: 20,
        containLabel: true, // 将标签算作图表的一部分
      },
      xAxis: [
        {
          name: "时间段", // x轴名称
          type: "category",
          data: xData,
          boundaryGap: false,
          axisLine: {
            lineStyle: {
              color: "#fff",
            },
          },

          axisLabel: {
            show: false,
          },
          axisTick: {
            show: false,
          },
        },
      ],
      yAxis: {
        name: "海拔(米)",
        type: "value",

        minorTick: {
          show: true,
        },
        minorLine: {
          show: true,
        },
        axisLabel: {
          show: true,
          textStyle: {
            color: "rgba(255, 255, 255, 0.60)",
            fontSize: "12px",
          },
        },
        axisLine: {
          show: true,
          lineStyle: {
            color: "#fff",
            width: 2,
          },
        },
        splitLine: {
          show: false,
        },
      },
      visualMap: [
        {
          show: false,
          dimension: 0,
          seriesIndex: 0, //第一部分数据
          pieces: [
            {
              lte: 6,
              color: "#009F00",
            },
            {
              gt: 6,
              lte: 8,
              color: "#338BB4",
            },
            {
              gt: 8,
              lte: 14,
              color: "#2557C2",
            },
            {
              gt: 14,
              lte: 17,
              color: "#2557C2",
            },
            {
              gt: 17,
              color: "#8143B2",
            },
          ],
        },
      ],
      series: [
        {
          name: "海拔",
          type: "line",
          symbolSize: 0,
          width: 6,
          data: [
            854, 2488, 1616, 2330, 1585, 4043, 2130, 1269, 2049, 2055, 680,
            1322, 1911, 3716, 2928, 4734, 631, 4314, 2575, 1636, 3749, 3669,
            3540, 3884, 1715, 2443, 4989, 3568, 1573, 3755, 2113, 1679, 1175,
            716, 3035, 3501, 2561, 4451, 4326, 1773, 3967, 830,
          ],
          lineStyle: {
            width: 4,
          },
          tooltip: {
            valueFormatter: function (value: string) {
              return value + "米";
            },
          },
          areaStyle: {
            color: "#414B4E",
            origin: "end",
            opacity: 1,
          },
          markArea: {
            silent: false,
            data: markAreaCfg.map((cfg) => [
              {
                xAxis: cfg.range[0],
                itemStyle: {
                  color: cfg.color,
                  opacity: 1,
                },
              },
              {
                xAxis: cfg.range[1],
              },
            ]),
          },
        },
        // {
        //   name: "Datasize",
        //   type: "line",
        //   barWidth: "20",
        //   yAxisIndex: 1,
        //   data: Datasize[subName] || [0, 7, 2, 5, 1, 3, 6, 2, 6, 1],
        //   tooltip: {
        //     valueFormatter: function (value: string) {
        //       return value + " TB";
        //     },
        //   },
        //   itemStyle: {
        //     color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
        //       { offset: 0, color: "rgba(240, 90, 40, 1)" },
        //       { offset: 0.5, color: "#823F29" },
        //       { offset: 1, color: "rgba(25, 38, 42, 1)" },
        //     ]),
        //   },
        // },
      ],
    };

    return options;
  }, []);

  return (
    <div
      className={cn("w-[740px] min-h-[600px] rounded-md ", style.profileMap)}
    >
      <ReactECharts
        option={ChartOptions}
        className="relative z-[1]"
        style={{
          width: "100%",
          height: 500,
        }}
      />
    </div>
  );
};

export default ProfileMap;

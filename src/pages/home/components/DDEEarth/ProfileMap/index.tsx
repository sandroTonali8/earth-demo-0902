import { Button } from "@douyinfe/semi-ui";
import { fail } from "assert";
import domtoimage from "dom-to-image";
import * as echarts from "echarts";
import ReactECharts from "echarts-for-react";
import EChartsReact from "echarts-for-react";
import { useAtom } from "jotai";
import { LegacyRef, useEffect, useMemo, useRef, useState } from "react";

import IconsAll from "@/components/Icons";
import { hoverIngItem } from "@/globals/profile";
import useT from "@/hooks/use-t";
import { cn } from "@/utils/shadcn";

import style from "./index.module.scss";

import LineEarth from "./LineEarth";
import PerformanceCharts from "./PerformanceCharts";
import Cards from "./components/cards";
import Legend from "./components/legend";
import lineData from "./config/lineData";
import Icons from "./config/tooltipIcons";

const ProfileMap = () => {
  const t = useT("map.ProfileMap");
  const t2 = useT("map.menu");

  // const disCountRef = useRef<any>(null);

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

    const markAreaCfg: { range: string[]; color: string }[] = [];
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
    const iconColor = [
      "#00B42A",
      "#14C9C9",
      "#57A9FB",
      "#A871E3",
      "#D91AD9",
      "#CB272D",
    ];
    const options = {
      backgroundColor: "#414B4E",
      tooltip: {
        trigger: "axis",
        // 设置浮层的 css 样式
        extraCssText:
          "width:180px;height:auto;border: none;background-color:rgba(0,0,0,0.8);color:#fff;padding: 10px;display: flex; flex-direction: column; z-index: 10;",
        formatter: function (params: any) {
          let str = "";
          const msgList = [
            {
              name: t("altitude"),
              val: params[0].data.value + t("Meters"),
              icon: Icons.Altitude,
            },
            {
              name: t("landforms"),
              val: params[0].data.landforms,
              icon: Icons.Mountain,
            },
            {
              name: t("years"),
              val: params[0].data.years,
              icon: Icons.Time,
            },
          ];
          for (const item of msgList) {
            str += `<div style='display: flex;justify-content: space-between;align-items: center;margin-bottom: 4px;'><label style='color: #C0C2C3;'><span style='display:inline-block;width:10px;height:10px;margin: 0 6px 1px 0;'>${item.icon}</span>${item.name}</label><span>${item.val}</span></div>`;
          }

          str += `<div  style='width: 100%;height: 1px;background: #42494B;margin: 10px 0;'></div>`;
          let _i = 0;
          for (const item of params[0].data.data) {
            str += `<div style='display: flex;justify-content: space-between;align-items: center;margin-bottom: 4px;'><label style='color: #C0C2C3;'><span style='display:inline-block;width:8px;height:8px;background:${iconColor[_i]};margin: 0 6px 4px 0;'></span>${item.name}</label><span>${item.val}</span></div>`;
            _i += 1;
          }
          return str;
        },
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
          name: "山脉", // x轴名称
          type: "category",
          data: [
            "",
            "中起伏山地",
            "",
            "大起伏山地",
            "中起伏山地",
            "小起伏山地",
            "丘陵",
            "平原",
          ],
          boundaryGap: true,
          axisLine: {
            lineStyle: {
              border: "1px solid black",
              color: "#fff",
            },
          },
          z: 1,
          axisLabel: {
            inside: true,
            margin: 12,
            shadowColor: "rgba(255, 255, 255, 0.20)",
          },
          splitLine: {
            show: false,
          },
          alignTicks: false,
          silent: false,
          triggerEvent: true,
          axisTick: {
            show: false,
          },
        },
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
        name: t("altitude") + `(${t("Meters")})`,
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
          data: lineData,
          xAxisIndex: 1,
          lineStyle: {
            width: 4,
          },

          areaStyle: {
            color: "#414B4E",
            origin: "end",
            opacity: 1,
          },
          markArea: {
            silent: false,
            emphasis: {
              disabled: true,
            },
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
      ],
    };

    return options;
  }, []);
  // const [hoverItem] = useAtom(hoverIngItem);

  // useEffect(() => {
  //   const { dataIndex, seriesIndex } = hoverItem;
  //   const echarts = disCountRef.current.getEchartsInstance();
  //   if (dataIndex && seriesIndex) {
  //     echarts.dispatchAction({
  //       type: "showTip",
  //       seriesIndex: 0,
  //       dataIndex: 9,
  //     });
  //   } else {
  //     echarts.dispatchAction({
  //       type: "hideTip",
  //     });
  //   }
  // }, [hoverItem]);

  async function downloadImg() {
    const dom_policy = document.getElementById("ProfileMapBox");
    if (dom_policy) {
      await domtoimage.toPng(dom_policy).then((dataUrl: any) => {
        const a = document.createElement("a");
        a.href = dataUrl;
        a.download = "ProfileMap.png";
        console.log("Checking", a);
        a.click();
      });
    }
  }

  return (
    <div
      className={cn("w-[1080px] rounded-md flex flex-col", style.profileMap)}
    >
      <Button
        theme="solid"
        className="downloadbtn !w-auto"
        onClick={() => downloadImg()}
        type="tertiary"
        icon={<IconsAll.Download />}
      >
        {t("DownloadGraph")}
      </Button>
      <label className="text-4 text-white font-medium mb-2.5 mt-[-15px] pt-2 w-[200px]">
        {t("Geoinfomation") + t2("ProfileMap")}
      </label>
      <div className="w-full flex flex-row">
        <div
          className="w-[740px] h-full mr-2.5 bg-[#3F4B4E] p-2.5 relative pt-[52px]"
          id="ProfileMapBox"
        >
          <Legend />
          <div className="w-[670px] rounded ml-5 pl-[46px]">
            <ReactECharts
              option={ChartOptions}
              // ref={disCountRef}
              className="mt-5 relative z-9"
              style={{
                width: "100%",
                height: 338,
              }}
              // onEvents={{
              //   click: (info) => {
              //     console.log("info", info);
              //   },
              // }}
            />
          </div>
          <div className="">
            <PerformanceCharts />
          </div>
        </div>
        <div className="w-[330px] h-full flex flex-col">
          <div className="w-full h-[300px] mb-2.5 rounded">
            <LineEarth />
          </div>
          <div className="w-full h-[310px] rounded">
            <Cards />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileMap;

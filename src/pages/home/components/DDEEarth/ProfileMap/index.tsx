import { Button } from "@douyinfe/semi-ui";
import domtoimage from "dom-to-image";
import ReactECharts from "echarts-for-react";
import { useMemo, useState } from "react";

import IconsAll from "@/components/Icons";
import useT from "@/hooks/use-t";
import { getProfileMapData } from "@/services/profileMap";
import { cn } from "@/utils/shadcn";

import style from "./index.module.scss";

import LineEarth from "./LineEarth";
import PerformanceCharts from "./PerformanceCharts";
import Cards from "./components/cards";
import Legend from "./components/legend";
// import lineData from "./config/lineData";
import Icons from "./config/tooltipIcons";

const ProfileMap = () => {
  const t = useT("map.ProfileMap");
  const t2 = useT("map.menu");

  // const disCountRef = useRef<any>(null);
  const [newMapData, setMapData] = useState<
    {
      value: number | null | undefined;
      landforms: string | null | undefined;
      years: string;
      data: {
        name: any;
        val: string | null | undefined;
      }[];
    }[]
  >([]);
  const [landforms, setLandform] = useState<
    API.ProfileMapResult["legend"]["landform"]
  >([]);
  const [lithology, setLithology] = useState<
    API.ProfileMapResult["legend"]["lithology"]
  >([]);

  const ChartOptions = useMemo(() => {
    const xData = [] as any[];
    for (let i = 1; i <= 100; i++) {
      xData.push(i + "");
    }
    const markColor: string[] = [];
    const xAxisLal: string[] = [];

    landforms.slice(0, 10).forEach((item) => {
      markColor.push(item.color);
      xAxisLal.push(item.type);
    });
    const lineColor: string[] = [];
    lithology.slice(0, 10).forEach((item) => {
      lineColor.push(item.color);
    });

    const markAreaCfg: { range: string[]; color: string }[] = [];
    let end = "";
    markColor.forEach((color, idx) => {
      const startTime = idx === 0 ? xData[idx] : end;
      const endTime = xData[(idx + 1) * 10];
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
            // {
            //   name: t("years"),
            //   val: params[0].data.years,
            //   icon: Icons.Time,
            // },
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
          data: xAxisLal.slice(0, 5),
          boundaryGap: true,
          axisLine: {
            lineStyle: {
              border: "1px solid black",
              color: "#fff",
            },
          },
          z: 4,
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
              lte: 12,
              color: lineColor[0],
            },
            {
              gt: 12,
              lte: 21,
              color: lineColor[1],
            },
            {
              gt: 21,
              lte: 32,
              color: lineColor[2],
            },
            {
              gt: 32,
              lte: 45,
              color: lineColor[3],
            },
            {
              gt: 45,
              lte: 52,
              color: lineColor[4],
            },
            {
              gt: 52,
              lte: 69,
              color: lineColor[5],
            },
            {
              gt: 69,
              lte: 77,
              color: lineColor[6],
            },
            {
              gt: 69,
              lte: 77,
              color: lineColor[7],
            },
            {
              gt: 77,
              lte: 85,
              color: lineColor[8],
            },
            {
              gt: 85,
              lte: 92,
              color: lineColor[9],
            },
            {
              gt: 92,
              lte: 100,
              color: lineColor[10],
            },
          ],
        },
      ],
      series: [
        {
          name: "海拔",
          type: "line",
          symbolSize: 0,
          width: 2,
          data: newMapData,
          xAxisIndex: 1,
          lineStyle: {
            width: 2.5,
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
  }, [newMapData]);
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

  const getNewData = (positions: number[][]) => {
    getProfileMapData(positions).then((data) => {
      setLandform(data.legend.landform);
      setLithology(data.legend.lithology);
      const newData = data.list.map((item) => {
        return {
          value: item.altitude,
          landforms: item.landform,
          years: "Middle Devonian",
          data: [
            {
              name: t("lithology"),
              val: item.lithology,
            },
            {
              name: t("sediment"),
              val: item.sediment + "m",
            },
            // {
            //   name: t("magmaticRock"),
            //   val: "30%",
            // },
            {
              name: t("crustalThickness"),
              val: item.crustal + "km",
            },
            {
              name: t("gravity"),
              val: item.gravity + "N/kg",
            },
            // {
            //   name: t("hydrogeololgy"),
            //   val: "23m3/s",
            // },
          ],
        };
      });
      setMapData(newData);
    });
  };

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
          <Legend LandformList={landforms} />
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
            <LineEarth getPositions={getNewData} />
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

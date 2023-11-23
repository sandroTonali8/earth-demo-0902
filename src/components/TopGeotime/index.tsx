import { Slider } from "@douyinfe/semi-ui";
import { GeoTimeScale } from "@zjugis/geo-timeline";
import ReactECharts from "echarts-for-react";
import { useAtom } from "jotai";
import { uniqueId } from "lodash";
import { useEffect, useRef, useState } from "react";

import { geotimeAtom } from "@/globals/geotime";
import { getGeoTimeScale } from "@/services/geoTime";

import style from "./index.module.scss";

export default function TopGeotime() {
  const [, setGeotime] = useAtom(geotimeAtom);

  const setTime = (val: { start: number; end: number }) => {
    setGeotime(val);
    setVal1(val.start);
    setVal2(val.end);
  };

  const [val1, setVal1] = useState(0);
  const [val2, setVal2] = useState(0);

  const geotimeLine = useRef<GeoTimeScale>();
  const id = uniqueId();

  useEffect(() => {
    const element = document.getElementById(id);
    if (!element?.clientWidth) return;
    element.innerHTML = "";

    const timeScale = getGeoTimeScale();

    geotimeLine.current = new GeoTimeScale(element, timeScale, {
      intervalSum: (d) => (d.leaf ? 1 : 0),
      onChange: (val) => {
        setTime({ start: val.data.start, end: val.data.end });
      },
      height: 140,
      tickLength: 10,
      neighborWidth: 80,
    });
  }, []);

  // const ChartOptions = {
  //     backgroundColor: "#19262A",
  //     grid: {
  //       left: -16,
  //       right: 4,
  //       top: 0,
  //       bottom: 8,
  //       containLabel: true, // 将标签算作图表的一部分
  //     },
  //     xAxis: [
  //       {
  //         name: "时间段1", // x轴名称
  //         type: "category",
  //         data: ["        4600",3800,3500,570,543,505,404,410,360,325,286,245,208,146,50,1.8],
  //         boundaryGap: false,

  //         interval: 20, //设置x轴刻度间隔
  //         splitNumber: 5,
  //         axisTick: {
  //           show: true,
  //           length: 10,
  //           inside: true,
  //           lineStyle: {
  //             border: "1px solid black",
  //             color: "#fff",
  //           },
  //         },

  //         axisLabel: {
  //           inside: true,
  //           color: "#fff",
  //           shadowColor: "rgba(255, 255, 255, 0.20)",
  //         },

  //         minorTick: {
  //           show: true,
  //           splitNumber: 5
  //         }
  //       },
  //       {
  //         name: "时间段", // x轴名称
  //         type: "category",
  //         data: [],
  //         boundaryGap: false,
  //         axisLine: {
  //           lineStyle: {
  //             color: "#fff",
  //           },
  //         },
  //       },
  //     ],
  //     yAxis: {
  //     },
  //     dataZoom: [
  //       {
  //         xAxisIndex: [1],
  //         start: 0,
  //         end: 10
  //       },
  //     ],
  //     series: [
  //       {
  //         name: "海拔",
  //         type: "line",
  //         symbolSize: 0,
  //         data: [],
  //       },
  //     ],
  // };

  const lineList = [
    3800, 3500, 570, 543, 505, 404, 410, 360, 325, 286, 245, 208, 146, 50, 1.8,
  ];

  return (
    <div className="w-full h-full overflow-hidden">
      <div
        className={
          "h-[36px] overflow-hidden bg-[#19262A] relative " + style.timeLineBox
        }
      >
        <div className={style.timeLine}>
          {lineList.map((item, index) => {
            const showTip1 =
              (!index && val1 > 3800) ||
              (index && val1 >= item && val1 <= lineList[index - 1]);
            const showTip2 =
              (!index && val2 > 3800) ||
              (index && val2 >= item && val2 <= lineList[index - 1]);
            const left = !index ? 4600 : lineList[index - 1];
            const right = !index ? lineList[0] : item;
            return (
              <div className={style.linebox}>
                <div className={style.scale}></div>
                {!index ? <label className={style.number1}>4600</label> : ""}
                <span className={style.number}>{item}</span>
                {showTip1 ? (
                  <div
                    className={style.firstTip}
                    style={{
                      left: `${((left - val1) * 100) / (left - right)}%`,
                    }}
                  >
                    {val1}
                  </div>
                ) : (
                  ""
                )}
                {showTip2 ? (
                  <div
                    className={style.firstTip}
                    style={{
                      left: `${((left - val2) * 100) / (left - right)}%`,
                    }}
                  >
                    {val2}
                  </div>
                ) : (
                  ""
                )}
              </div>
            );
          })}
        </div>

        {/* <Slider className="sltAAA" defaultValue={[20, 60]} range tooltipVisible={true} max={4000} min={0} aria-valuetext='666' marks={['20','200','2000']} verticalReverse={true} railStyle={{ backgroundColor: 'transparent' }}></Slider> */}

        {/* <ReactECharts
          option={ChartOptions}
          className="relative z-9"
          style={{
            width: "100%",
            height: 42,
          }}
        /> */}
      </div>
      <div className="w-full h-[140px] bg-[#2B2D31]" id={id} />
    </div>
  );
}

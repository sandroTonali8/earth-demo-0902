import useUrlState from "@ahooksjs/use-url-state";
import { Button, Spin } from "@douyinfe/semi-ui";
import domtoimage from "dom-to-image";
import ReactECharts from "echarts-for-react";
import { useCallback, useMemo, useState } from "react";
import useSWR from "swr";

import IconsAll from "@/components/Icons";
import useT from "@/hooks/use-t";
import { getProfileMap } from "@/services/profileMap";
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

  const [queryParams] = useUrlState<Record<string, any>>();
  const [hoveredItem, setHoveredItem] = useState<API.ProfileMapItem>();

  const positions = useMemo(() => {
    const arr = queryParams.line?.split(",").map(Number);
    if (!arr) return undefined;
    const result: number[][] = [];
    let i = 0;
    while (i < arr.length) {
      result.push([arr[i], arr[i + 1]]);
      i += 2;
    }
    return result;
  }, [queryParams.line]);

  const { data, isValidating } = useSWR(
    ["/api/profile", positions],
    () => (positions ? getProfileMap(positions) : undefined),
    {
      revalidateOnFocus: false,
      revalidateIfStale: false,
    },
  );

  type DataItem = {
    value: number;
    data: {
      lithology: {
        name: any;
        val: string;
        color: string;
      };
      landform: {
        name: any;
        val: string;
        color: string;
      };
      magnetism: {
        name: any;
        val: string;
      };
      crustal: {
        name: any;
        val: string;
      };
      gravity: {
        name: any;
        val: string;
      };
    };
  };

  const mapData = useMemo(() => {
    if (!data) return undefined;
    const newData = data.list.map((item) => {
      return {
        value: item.altitude,
        data: {
          landform: {
            name: t("landforms"),
            val: item.landform,
            color: data.legend.landform[item.landform] || "#000",
          },
          lithology: {
            name: t("Age"),
            val: item.lithology,
            color: item.lithology
              ? data.legend.lithology[item.lithology] || "#000"
              : "#000",
          },
          magnetism: {
            name: t("magnetism"),
            val: `${item.magnetism?.toFixed(2)}%`,
            color: "#206ccf",
          },
          gravity: {
            name: t("gravity"),
            val: item.gravity?.toFixed(2) + "N/kg",
            color: "#551db0",
          },
          crustal: {
            name: t("mohoDepth"),
            val: item.crustal?.toFixed(2) + "km",
            color: "#A1151E",
          },
        },
      };
    });

    return newData;
  }, [data, t]);

  const ChartOptions = useMemo(() => {
    if (!mapData) return undefined;

    const areaData = [];
    let idx = 0,
      lastIdx = 0;

    while (idx < mapData.length) {
      const item = mapData[idx].data.lithology;
      const lastItem = mapData[lastIdx].data.lithology;
      if (idx === mapData.length - 1 || item.val !== lastItem.val) {
        areaData.push([
          {
            xAxis: lastIdx,
            itemStyle: {
              color: lastItem.color,
              opacity: 1,
            },
          },
          {
            xAxis: idx,
          },
        ]);
        lastIdx = idx;
      }
      idx++;
    }

    const options = {
      backgroundColor: "#344650",
      tooltip: {
        trigger: "axis",
        // 设置浮层的 css 样式
        extraCssText:
          "height:auto;border: none;background-color:rgba(0,0,0,0.8);color:#fff;padding: 10px;display: flex; flex-direction: column; z-index: 10;",
        formatter: function (params: any) {
          const item = data?.list[params[0].dataIndex];
          setHoveredItem(item);
          let str = "";
          const dataItem = params[0].data as DataItem;
          const msgList = [
            {
              name: t("altitude"),
              val: dataItem.value + t("Meters"),
              icon: Icons.Altitude,
            },
            // {
            //   name: t("landforms"),
            //   val: dataItem.data.landform.val,
            //   icon: Icons.Mountain,
            // },
          ];
          for (const item of msgList) {
            str += `<div style='display: flex;justify-content: space-between;align-items: center;margin-bottom: 4px;'><label style='color: #C0C2C3;'><span style='display:inline-block;width:10px;height:10px;margin: 0 6px 1px 0;'>${item.icon}</span>${item.name}</label><span>${item.val}</span></div>`;
          }

          str += `<div  style='width: 100%;height: 1px;background: #42494B;margin: 10px 0;'></div>`;
          let _i = 0;
          for (const item of Object.values(dataItem.data)) {
            str += `<div style='display: flex; gap: 1rem; justify-content: space-between;align-items: center;margin-bottom: 4px;'><label style='color: #C0C2C3;'><span style='display:inline-block;width:8px;height:8px;background:${
              (item as any).color
            };margin: 0 6px 1px 0;'></span>${item.name}</label><span>${
              item.val
            }</span></div>`;
            _i += 1;
          }
          return str;
        },
      },
      grid: {
        left: 2,
        right: 0,
        top: 27,
        bottom: 20,
        containLabel: true, // 将标签算作图表的一部分
      },
      xAxis: [
        {
          type: "category",
          data: mapData.map((item) => item.data.lithology.val),
          boundaryGap: true,
          axisLine: {
            lineStyle: {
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
          silent: false,
          triggerEvent: true,
          axisTick: {
            show: false,
          },
        },
      ],
      yAxis: {
        name: t("altitude") + `(${t("Meters")})`,
        type: "value",
        nameTextStyle: {
          padding: [0, 0, 0, 80], // 上右下左与原位置距离
        },
        minorTick: {
          show: true,
        },
        axisLabel: {
          show: true,
          color: "rgba(255, 255, 255, 0.60)",
          fontSize: "12px",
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
          pieces: mapData.map((item, index) => ({
            gt: index,
            lte: index + 1,
            color: item.data.landform.color,
          })),
        },
      ],
      series: [
        {
          type: "line",
          symbolSize: 0,
          data: mapData,
          lineStyle: {
            width: 5,
          },
          areaStyle: {
            color: "#344650",
            origin: "end",
            opacity: 1,
          },
          markArea: {
            silent: false,
            emphasis: {
              disabled: true,
            },
            data: areaData,
          },
        },
      ],
    };

    return options;
  }, [mapData]);

  async function downloadImg() {
    const dom_policy = document.getElementById("ProfileMapBox");
    if (dom_policy) {
      await domtoimage.toPng(dom_policy).then((dataUrl: any) => {
        const a = document.createElement("a");
        a.href = dataUrl;
        a.download = "ProfileMap.png";
        a.click();
      });
    }
  }

  const mouseEvents = useMemo(() => {
    return {
      globalout: () => {
        setHoveredItem(undefined);
      },
    };
  }, [data]);

  return (
    <div
      className={cn(
        "w-full h-[310px] flex flex-col relative bg-[#1C2C35]/90 justify-between",
        style.profileMap,
      )}
    >
      <Button
        theme="solid"
        className="downloadbtn !w-auto"
        onClick={() => downloadImg()}
        type="tertiary"
        icon={<IconsAll.Download />}
      >
        {t("Download")}
      </Button>
      <label className="text-4 text-white font-medium pt-2.5 pl-2.5">
        {t("Geoinfomation") + t2("ProfileMap")}
      </label>
      <Spin
        spinning={isValidating}
        style={{ width: "100%", height: "16.25rem" }}
        tip={t("analysis")}
      >
        {data && (
          <div className="w-full flex flex-col h-[16.25rem] justify-between">
            <div
              className="w-full flex h-[13.75rem] flex-row justify-around"
              id="ProfileMapBox"
            >
              <div className="w-[41.66%] h-full rounded-md bg-[#344650] pl-8.5 py-2 pr-2 flex justify-end">
                <ReactECharts
                  option={ChartOptions}
                  onEvents={mouseEvents}
                  className="relative z-9"
                  style={{
                    width: "100%",
                    height: 204,
                  }}
                />
              </div>
              <div className="w-[41.66%] h-full rounded-md bg-[#344650] py-[1.125rem] pl-1 pr-2.5">
                <PerformanceCharts data={data} />
              </div>
              <div className="w-[13.88%] h-full rounded-md overflow-hidden">
                <LineEarth
                  positions={positions}
                  heightLightPos={
                    hoveredItem ? [hoveredItem.lon, hoveredItem.lat] : undefined
                  }
                />
              </div>
            </div>
            {/* <div className="w-full h-[19.375rem] rounded">
              <Cards />
            </div> */}
            <div className="w-full h-[1.875rem] relative">
              <Legend
                LandformList={Object.entries(data?.legend.landform).map(
                  (item) => ({ type: item[0], color: item[1] }),
                )}
                LithologyList={Object.entries(data?.legend.lithology).map(
                  (item) => ({ type: item[0], color: item[1] }),
                )}
              />
            </div>
          </div>
        )}
      </Spin>
    </div>
  );
};

export default ProfileMap;

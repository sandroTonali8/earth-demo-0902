import * as echarts from "echarts";
import ReactECharts from "echarts-for-react";
import { useAtom } from "jotai";
import { useEffect, useMemo, useState } from "react";

import Icons from "@/components/Icons";
import { subjectAtom } from "@/globals/subject";
import useT from "@/hooks/use-t";

export default function LineChart() {
  const [{ name: subName }] = useAtom(subjectAtom);
  const [subject, setSubject] = useState(subName);

  useEffect(() => {
    setSubject(subName);
  }, [subName]);
  const t = useT("lineChart");

  type Dataset = {
    Paleoclimate: number[];
    Paleogeography: number[];
  };

  const Dataset = {
    Paleogeography: [0, 320, 132, 501, 434, 790, 330, 610, 150, 500],
    Paleoclimate: [0, 786, 140, 433, 331, 227, 234, 491, 778, 187],
  } as Dataset;
  const Datasize = {
    Paleogeography: [0, 7, 2, 5, 1, 3, 6, 2, 6, 1],
    Paleoclimate: [0, 6, 4, 2, 1, 5, 2, 1, 7, 3],
  } as Dataset;

  const setValue = {
    Paleogeography: 4332,
    Paleoclimate: 2660,
  } as any;
  const sizeValue = {
    Paleogeography: 10,
    Paleoclimate: 6.7,
  } as any;

  const ChartOptions = useMemo(() => {
    const options = {
      backgroundColor: "rgba(255, 255, 255, 0)",
      tooltip: {
        trigger: "axis",
      },
      legend: {
        data: ["Dataset", "Datasize"],
        bottom: "-10",
        left: 15,
        icon: "rect",
        padding: 15,
        itemGap: 30,
        textStyle: {
          color: "rgba(255, 255, 255, 0.60)",
          fontSize: "13px",
          fontWeight: 400,
        },
      },
      grid: {
        left: 0,
        right: 5,
        bottom: 50,
        top: 32,
      },
      xAxis: {
        type: "category",
        data: [
          "",
          "400ma",
          "350ma",
          "300ma",
          "250ma",
          "200ma",
          "150ma",
          "100ma",
          "50ma",
          "0ma",
        ],
        splitLine: {
          show: false,
        },
        boundaryGap: true,
        axisLine: {
          lineStyle: {
            color: "rgba(255, 255, 255, 0.20)",
          },
        },

        axisLabel: {
          show: true,
          textStyle: {
            color: "rgba(255, 255, 255, 0.60)",
            fontSize: "12px",
          },
          margin: 8,
        },
      },
      yAxis: [
        {
          name: "   Dataset(个)",
          type: "value",
          nameLocation: "end",
          nameTextStyle: {
            verticalAlign: "bottom",
            align: "left",
            color: "rgba(255, 255, 255, 0.70)",
          },
          axisLabel: {
            show: true,
            textStyle: {
              color: "rgba(255, 255, 255, 0.60)",
              fontSize: "12px",
            },
            margin: -40, //轴线上的文字与线的距离
          },
          axisLine: {
            lineStyle: {
              color: "rgba(255, 255, 255, 0)",
            },
          },
          splitLine: {
            show: false,
          },
        },
        {
          nameLocation: "end",
          name: "Datasize(TB)",
          type: "value",
          nameTextStyle: {
            align: "right",
            color: "rgba(255, 255, 255,  0.70)",
          },
          axisLabel: {
            show: true,
            textStyle: {
              color: "rgba(255, 255, 255, 0.60)",
              fontSize: "12px",
            },
            margin: -6, //轴线上的文字与线的距离
          },
          axisLine: {
            lineStyle: {
              color: "rgba(255, 255, 255, 0)",
            },
          },
          splitLine: {
            show: false,
          },
        },
      ],
      series: [
        {
          name: "Dataset",
          type: "bar",
          barWidth: "20",
          yAxisIndex: 0,
          data: Dataset[subName] || [
            0, 320, 132, 501, 434, 790, 330, 610, 150, 500,
          ],
          tooltip: {
            valueFormatter: function (value: string) {
              return value + " 个";
            },
          },
          itemStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              { offset: 0, color: "rgba(241, 144, 30, 1)" },
              { offset: 0.5, color: "#865B24" },
              { offset: 1, color: "rgba(25, 38, 42, 1)" },
            ]),
          },
        },
        {
          name: "Datasize",
          type: "bar",
          barWidth: "20",
          yAxisIndex: 1,
          data: Datasize[subName] || [0, 7, 2, 5, 1, 3, 6, 2, 6, 1],
          tooltip: {
            valueFormatter: function (value: string) {
              return value + " TB";
            },
          },
          itemStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              { offset: 0, color: "rgba(240, 90, 40, 1)" },
              { offset: 0.5, color: "#823F29" },
              { offset: 1, color: "rgba(25, 38, 42, 1)" },
            ]),
          },
        },
      ],
    };
    return options;
  }, [subName]);

  return (
    <div className="w-full linechart flex border border-[#56585B] rounded-t-sm overflow-hidden">
      <div className="left-chart flex-grow bg-[#19262A] relative">
        <ReactECharts
          option={ChartOptions}
          className="relative z-[1]"
          style={{
            width: "100%",
            height: 220,
          }}
        />
        <div className="h-6 bg-darkblue w-full absolute bottom-0 z-0 rounded"></div>
      </div>
      <div className="min-w-[159px] bg-darkblue flex flex-col pl-5 pt-6 border-l-[1px] border-[#ffffff33]">
        <span className="text-sm text-white opacity-80">{t("dataset")}</span>
        <p className="flex mb-10 items-center">
          <label className="text-base text-white">
            {setValue[subject] || 4332}
          </label>{" "}
          <Icons.Line className="ml-1 mr-0.5" />{" "}
          <span className="text-xs text-primary">30/{t("day")}</span>
        </p>

        <span className="text-sm text-white opacity-80">{t("datasize")}</span>
        <p className="flex mb-4 items-center">
          <label className="text-base text-white">
            {sizeValue[subject] || 10}TB
          </label>{" "}
          <Icons.Line className="ml-1 mr-0.5" />{" "}
          <span className="text-xs text-primary">30/{t("day")}</span>
        </p>
      </div>
    </div>
  );
}

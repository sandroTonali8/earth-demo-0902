import ReactECharts from "echarts-for-react";
import { useAtom } from "jotai";
import { useEffect, useMemo } from "react";

import Icons from "@/components/Icons";
import { subjectAtom } from "@/globals/subject";
import useT from "@/hooks/use-t";

export default function LineChart() {
  const [subject, setSubject] = useAtom(subjectAtom);
  const { name: subName } = subject;

  useEffect(() => {}, [subName]);
  const t = useT("lineChart");

  type subData = {
    Paleoclimate: number[];
    Paleogeography: number[];
  };

  const subData = {
    Paleoclimate: [
      0, 600, 400, 260, 126, 520, 210, 320, 132, 501, 434, 790, 330, 610, 150,
      500,
    ],
    Paleogeography: [
      0, 781, 228, 563, 127, 338, 601, 786, 140, 433, 331, 227, 234, 491, 778,
      187,
    ],
  };

  const ChartOptions = useMemo(() => {
    console.log(subName);
    const options = {
      backgroundColor: "rgba(255, 255, 255, 0)",
      tooltip: {
        trigger: "axis",
      },
      grid: {
        left: 0,
        right: 0,
        bottom: 50,
        top: 18,
      },
      xAxis: {
        type: "category",
        data: [
          "",
          "700ma",
          "650ma",
          "600ma",
          "550ma",
          "500ma",
          "450ma",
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
      yAxis: {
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
      series: [
        {
          name: "Modeling",
          type: "bar",
          color: "#48CDFD",
          barGap: "50",
          barWidth: "20",
          barCategoryGap: "50",
          data: subData[subName] || [
            0, 600, 400, 260, 126, 520, 210, 320, 132, 501, 434, 790, 330, 610,
            150, 500,
          ],
        },
        // {
        //   name: "Modeling2",
        //   color: "#FFED47",
        //   type: "bar",
        //   symbol: "none",
        //   data: [520, 232, 701, 154, 290, 630, 120, 520, 460],
        //   large: true,
        //   itemStyle: {
        //     normal: {
        //       lineStyle: {
        //         width: 1,
        //       },
        //     },
        //   },
        // },
        // {
        //   name: "Modeling3",
        //   color: "#30FF8F",
        //   type: "bar",
        //   symbol: "none",
        //   data: [150, 432, 201, 334, 590, 800, 410, 260, 370],
        //   large: true,
        //   itemStyle: {
        //     normal: {
        //       lineStyle: {
        //         width: 1,
        //       },
        //     },
        //   },
        // },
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
            height: 195,
          }}
        />
        <div className="h-8 bg-darkblue w-full absolute bottom-0 z-0 rounded"></div>
      </div>
      <div className="min-w-[159px] bg-darkblue flex flex-col pl-5 pt-6 border-l-[1px] border-[#ffffff33]">
        <span className="text-sm text-white opacity-80">{t("dataset")}</span>
        <p className="flex mb-4 items-center">
          <label className="text-base text-white">4332</label>{" "}
          <Icons.Line className="ml-1 mr-0.5" />{" "}
          <span className="text-xs text-primary">30/{t("day")}</span>
        </p>

        <span className="text-sm text-white opacity-80">{t("size")}</span>
        <p className="flex mb-4 items-center">
          <label className="text-base text-white">10TB</label>{" "}
          <Icons.Line className="ml-1 mr-0.5" />{" "}
          <span className="text-xs text-primary">30/{t("day")}</span>
        </p>

        <span className="text-sm text-white opacity-80">{t("export")}</span>
        <p className="flex mb-4 items-center">
          <label className="text-base text-white">3222</label>{" "}
          <Icons.Line className="ml-1 mr-0.5" />{" "}
          <span className="text-xs text-primary">30/{t("day")}</span>
        </p>
      </div>
    </div>
  );
}

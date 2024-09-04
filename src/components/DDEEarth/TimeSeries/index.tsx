import useUrlState from "@ahooksjs/use-url-state";
import { InputNumber, Select, Spin, Toast } from "@douyinfe/semi-ui";
import { useAtom } from "jotai";
import { useEffect, useMemo, useState } from "react";

import { reporterAtom } from "@/globals/reporter";
import { useDataSet } from "@/hooks/use-dataset";
import useT from "@/hooks/use-t";
import { getTifValueByPos } from "@/services/tiff";

import SeriesCharts from "./SeriesChart";

const TimeSeries = () => {
  const { dataSet } = useDataSet();
  const [data, setData] = useState<number[][]>([]);
  const [queryParams, setQueryParams] = useUrlState<Record<string, any>>({});
  const [loading, setLoading] = useState(false);
  const [reporter, setReporter] = useAtom(reporterAtom);

  const t = useT("timeSeries");

  const NumPos = useMemo(
    () =>
      queryParams.lon && queryParams.lat
        ? [+queryParams.lon, +queryParams.lat]
        : undefined,
    [queryParams.lon, queryParams.lat],
  );

  const selectedDataSet = useMemo(() => {
    return dataSet.find((e) => e.id === queryParams.dataset);
  }, [dataSet, queryParams.dataset]);

  const [newTitle, setNewTitle] = useState("");

  useEffect(() => {
    if (!NumPos || !selectedDataSet) return;
    const layers = selectedDataSet.layers.filter(
      (item) => item.method === "tiff",
    );
    if (layers.length) {
      setLoading(true);

      getTifValueByPos({
        positions: [NumPos],
        urls: layers.map((item) => item.url),
      })
        .then((values) => {
          const result = layers.map((item, index) => [
            item.geologicAge ?? 0,
            +(values[index][0] ?? 0).toFixed(2),
          ]);
          setData(result);
          setLoading(false);
        })
        .catch(() => {
          setLoading(false);
        });
    } else {
      Toast.warning(t("Please_select_tiff"));
    }

    const text = `${selectedDataSet?.name + t("Time_series_diagram")}`;
    const textArr = text.split("");
    textArr.splice(36, 0, " \n");
    const newtext = textArr.join("");
    setNewTitle(text.length > 36 ? newtext : text);
  }, [selectedDataSet, NumPos]);

  return (
    <div className="semi-always-dark p-3.5 border-t border-[#384A54]">
      <div className="text-white flex flex-col mb-2">
        <span className="text-xs text-white/50 mb-1.5">
          {t("Select_Dataset")}
        </span>
        <Select
          showArrow
          showClear
          onChange={(val) => {
            reporter?.sendClkEvent(
              "clk",
              "EarthExplorer_timeSeriesAnalysis_selectDataSet",
              {
                datasetId: val,
              },
            );
            setQueryParams({
              dataset: dataSet.find((e) => e.id === val)?.id,
            });
          }}
          value={selectedDataSet?.id}
          style={{
            width: "100%",
            border: "1px solid #384A54",
            borderRadius: "4px",
          }}
          optionList={dataSet
            .filter((item) => item.method === "tiff")
            .map((item) => ({
              label: item.name,
              value: item.id,
            }))}
        />
        <span className="text-xs text-white/50 mt-3.5 mb-1.5">
          {t("Select_points_map")}
        </span>
        <div className="flex gap-3">
          <span className="text-sm text-white/60 flex items-center">
            {t("longitude")}
            <InputNumber
              value={+queryParams?.lon}
              innerButtons={true}
              onChange={(val) =>
                setQueryParams({
                  lon: val,
                })
              }
              style={{
                width: 120,
                marginLeft: "10px",
                border: "1px solid #384A54",
                borderRadius: "4px",
              }}
              min={-180}
              max={180}
            />
          </span>
          <span className="text-sm text-white/60 flex items-center">
            {t("latitude")}
            <InputNumber
              value={+queryParams?.lat}
              innerButtons={true}
              onChange={(val) =>
                setQueryParams({
                  lat: val,
                })
              }
              style={{
                width: 120,
                marginLeft: "10px",
                border: "1px solid #384A54",
                borderRadius: "4px",
              }}
              min={-90}
              max={90}
            />
          </span>
        </div>
      </div>

      <Spin spinning={loading}>
        {!!NumPos && !!selectedDataSet && (
          <SeriesCharts
            data={data}
            title={{
              text: newTitle,
              subtext: `${t("LonAndLat")}：${NumPos[0]}, ${NumPos[1]}`,
              left: "center",
              textStyle: {
                color: "white",
              },
            }}
          />
        )}
      </Spin>
    </div>
  );
};

export default TimeSeries;

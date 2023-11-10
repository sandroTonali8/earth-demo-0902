import useUrlState from "@ahooksjs/use-url-state";
import { InputNumber, Select, Spin, Toast } from "@douyinfe/semi-ui";
import { useAtom } from "jotai";
import { useEffect, useMemo, useState } from "react";

import { earth } from "@/globals/earth";
import { viewerAtom } from "@/globals/viewer";
import { useDataSet } from "@/hooks/use-dataset";
import { getTifValueByPos } from "@/services/tiff";
import { CartesiantoLonlat } from "@/utils/map";

import SeriesCharts from "./SeriesChart";

import type { Subscriber } from "@/utils/EarthPlugins/recommend-plugins";

const TimeSeries = () => {
  const [viewer] = useAtom(viewerAtom);
  const { dataSet } = useDataSet();
  const [data, setData] = useState<number[][]>([]);
  const [queryParams, setQueryParams] = useUrlState<Record<string, any>>({});
  const [loading, setLoading] = useState(false);
  const visible = queryParams.lineChart === "true";

  const NumPos = useMemo(
    () =>
      queryParams.lon && queryParams.lat
        ? [+queryParams.lon, +queryParams.lat]
        : undefined,
    [queryParams],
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
        pos: NumPos,
        urls: layers.map((item) => item.url),
      })
        .then((values) => {
          const result = layers.map((item, index) => [
            item.geologicAge,
            +values[index].toFixed(2),
          ]);
          setData(result);
          setLoading(false);
        })
        .catch(() => {
          setLoading(false);
        });
    } else {
      Toast.warning("请选择有效的tiff数据集");
    }

    const text = `${selectedDataSet?.name}时间序列图`;
    const textArr = text.split("");
    textArr.splice(36, 0, " \n");
    const newtext = textArr.join("");
    setNewTitle(text.length > 36 ? newtext : text);
  }, [selectedDataSet, NumPos]);

  useEffect(() => {
    if (!viewer) return;

    const func = (move: Subscriber.EventArgs) => {
      const val = CartesiantoLonlat(move.position, viewer);
      if (val) {
        setQueryParams({
          lon: +val[0].toFixed(6),
          lat: +val[1].toFixed(6),
        });
      }
    };

    earth?.on("LEFT_CLICK", func);

    return () => {
      earth?.off("LEFT_CLICK", func);
    };
  }, [viewer]);

  return (
    <div className="semi-always-dark">
      <div className="text-white flex flex-col gap-2 mb-2">
        <span className="text-base">选择数据集</span>
        <Select
          showArrow
          showClear
          onChange={(val) => {
            setQueryParams({
              dataset: dataSet.find((e) => e.id === val)?.id,
            });
          }}
          value={selectedDataSet?.id}
          style={{ width: "90%" }}
          optionList={dataSet
            .filter((item) => item.method === "tiff")
            .map((item) => ({
              label: item.name,
              value: item.id,
            }))}
        />
        <span className="text-base">从地图上选点</span>
        <div className="flex gap-2">
          <span>
            经度：
            <InputNumber
              value={+queryParams?.lon}
              onChange={(val) =>
                setQueryParams({
                  lon: val,
                })
              }
              style={{ width: 120 }}
              min={-180}
              max={180}
            />
          </span>
          <span>
            纬度：
            <InputNumber
              value={+queryParams?.lat}
              onChange={(val) =>
                setQueryParams({
                  lat: val,
                })
              }
              style={{ width: 120 }}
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
              subtext: `经纬度：${NumPos[0]}, ${NumPos[1]}`,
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

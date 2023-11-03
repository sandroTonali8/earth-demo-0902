import { InputNumber, Select, Spin, Toast } from "@douyinfe/semi-ui";
import { useEffect, useMemo, useState } from "react";

import { DataSetHook } from "@/hooks/use-dataset";
import { ViewerHook } from "@/hooks/use-viewer";
import { getTifValueByPos } from "@/services/tiff";
import { CartesiantoLonlat } from "@/utils/map";

import styles from "./index.module.scss";

import { earth } from "..";
import SeriesCharts from "./SeriesChart";

import type { Subscriber } from "@dde-earth/recommend-plugins";

const TimeSeries = () => {
  const { viewer } = ViewerHook.useHook();
  const { dataSet } = DataSetHook.useHook();
  const [data, setData] = useState<number[][]>([]);
  const [queryParams, setQueryParams] = useState<Record<string, any>>({});
  const [lonlat, setLonlat] = useState<{
    lon?: number;
    lat?: number;
  }>();
  const [loading, setLoading] = useState(false);

  const pos = queryParams.pos as string;

  const NumPos = useMemo(() => pos?.split(",").map((item) => +item), [pos]);

  const selectedDataSet = useMemo(() => {
    return dataSet.find((e) => e.id === queryParams.dataset);
  }, [dataSet, queryParams.dataset]);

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
  }, [selectedDataSet, NumPos]);

  useEffect(() => {
    if (!viewer) return;

    const func = (move: Subscriber.EventArgs) => {
      const val = CartesiantoLonlat(move.position, viewer);
      if (val) {
        onChange({
          lon: +val[0].toFixed(6),
          lat: +val[1].toFixed(6),
        });
      }
    };

    earth?.on("LEFT_CLICK", func);

    return () => {
      earth?.off("LEFT_CLICK", func);
    };
  }, [queryParams.tool]);

  useEffect(() => {
    if (!NumPos) return;
    setLonlat({
      lon: NumPos[0],
      lat: NumPos[1],
    });
  }, [NumPos]);

  function onChange(val: typeof lonlat) {
    const newLonlat = {
      ...lonlat,
      ...val,
    };
    setLonlat(newLonlat);
    if (
      typeof newLonlat.lon === "number" &&
      typeof newLonlat.lat === "number"
    ) {
      setQueryParams({
        pos: [newLonlat.lon, newLonlat.lat].join(","),
      });
    }
  }

  return (
    <div className={styles["time-series"]}>
      <h2>选择数据集</h2>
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
        optionList={dataSet.map((item) => ({
          label: item.name,
          value: item.id,
        }))}
      />
      <h2>从地图上选点</h2>
      <div className={styles["lonlat"]}>
        <span>
          经度：
          <InputNumber
            value={lonlat?.lon}
            onChange={(val) =>
              onChange({
                lon: +val,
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
            value={lonlat?.lat}
            onChange={(val) =>
              onChange({
                lat: +val,
              })
            }
            style={{ width: 120 }}
            min={-90}
            max={90}
          />
        </span>
      </div>
      <Spin spinning={loading}>
        {!!lonlat && !!selectedDataSet && (
          <SeriesCharts
            data={data}
            title={{
              text: `${selectedDataSet?.name}时间序列图`,
              subtext: `经纬度：${lonlat?.lon}, ${lonlat?.lat}`,
              left: "center",
            }}
          />
        )}
      </Spin>
    </div>
  );
};

export default TimeSeries;

import useUrlState from "@ahooksjs/use-url-state";
import { Collapse, Spin } from "@douyinfe/semi-ui";
import { Cartographic, ImageryLayer } from "cesium";
import { useAtom } from "jotai";
import { useEffect, useMemo, useState } from "react";

import { DragablePanel } from "@/components/DragablePanel";
import { viewerAtom } from "@/globals/viewer";
import { useLayer } from "@/hooks/use-layer";
import useT from "@/hooks/use-t";
import { clearHeighLightGeo, getLevel, heighLightGeojson } from "@/utils/map";

import QueryResultCard from "./QueryResultCard";

import type { Layer } from "@/typings/layer";
import type { ImageryLayerFeatureInfo, ImageryProvider, Viewer } from "cesium";

const { Panel } = Collapse;

const LayerGetFeaturesInfo: React.FC = () => {
  const t = useT("map.spatialQuery");
  const [viewer] = useAtom(viewerAtom);
  const [queryParams, setQueryParams] = useUrlState();
  const pos = useMemo(
    () =>
      queryParams.lon && queryParams.lat
        ? [+queryParams.lon, +queryParams.lat]
        : undefined,
    [queryParams.lon, queryParams.lat],
  );

  const [featuresInfo, setFeaturesInfo] = useState<
    {
      layer: Layer.layerManageItem;
      featureInfo: ImageryLayerFeatureInfo[];
    }[]
  >([]);
  const [activeKey, setActiveKey] = useState<string | string[]>();
  const [visible, setVisible] = useState(false);
  const [loading, setLoading] = useState(false);
  const { allLayers } = useLayer();

  const Providers = useMemo(() => {
    setFeaturesInfo([]);
    setVisible(false);
    setLoading(false);
    setActiveKey(undefined);
    const result: {
      layer: Layer.layerManageItem;
      imageryProvider: ImageryProvider;
    }[] = [];
    allLayers.map((layer) => {
      if (
        layer.show &&
        layer.layerObj.instance instanceof ImageryLayer &&
        ["wms", "wmts", "arcgis", "tiff"].indexOf(layer.layer.method) !== -1
      ) {
        result.push({
          layer,
          imageryProvider: layer.layerObj.instance.imageryProvider,
        });
      }
    });
    return result;
  }, [allLayers]);

  useEffect(() => {
    if (!pos || !viewer || Providers.length === 0) {
      setFeaturesInfo([]);
      setVisible(false);
      return;
    }
    setLoading(true);
    const level = getLevel(viewer);
    const cartographic = Cartographic.fromDegrees(pos[0], pos[1]);
    const promise = Providers.map(async (item) => {
      const provider = item.imageryProvider;
      const xy = provider.tilingScheme.positionToTileXY(cartographic, level);
      const res = await provider.pickFeatures(
        xy.x,
        xy.y,
        level,
        cartographic.longitude,
        cartographic.latitude,
      );
      return {
        layer: item.layer,
        res,
      };
    });

    Promise.all(promise).then((result) => {
      const info: typeof featuresInfo = [];
      result.map((item) => {
        if (typeof item.res === "object" && Object.keys(item.res).length) {
          info.push({
            layer: item.layer,
            featureInfo: item.res,
          });
        }
      });
      setVisible(true);
      setFeaturesInfo(info);
      if (!info.find((item) => item.layer.id === activeKey))
        setActiveKey(info?.[0]?.layer.id);
      setLoading(false);
    });
  }, [pos, Providers]);

  useEffect(() => {
    clearHeighLightGeo();
  }, [visible]);

  useEffect(() => {
    clearHeighLightGeo();
    const geos = featuresInfo
      .find((item) => item.layer.id === activeKey)
      ?.featureInfo.map((item) => item.data);
    if (geos?.[0]?.geometry)
      heighLightGeojson(geos, {
        r: 255,
        g: 0,
        b: 0,
        a: 0.3,
      });
  }, [activeKey, featuresInfo]);

  return (
    <DragablePanel
      visible={visible}
      className="absolute top-10 right-28 z-10 w-80 p-2 bg-component-background text-white shadow-lg rounded-lg"
      bounds={{ top: -30, right: 90 }}
      onClose={() => {
        setVisible(false);
        setActiveKey(undefined);
        setQueryParams({
          lon: undefined,
          lat: undefined,
        });
      }}
      title={`Lon/Lat (${pos && pos[0] + ", " + pos[1]})`}
    >
      <Spin spinning={loading}>
        {featuresInfo?.length === 0 ? (
          t("noData")
        ) : (
          <Collapse accordion activeKey={activeKey} onChange={setActiveKey}>
            {featuresInfo.map((item) => (
              <Panel
                itemKey={item.layer.id}
                header={
                  <h3 className="break-words text-white">
                    {item.layer.layerName}
                  </h3>
                }
                className="!border-none text-white"
                key={item.layer.id}
              >
                <QueryResultCard features={item.featureInfo} />
              </Panel>
            ))}
          </Collapse>
        )}
      </Spin>
    </DragablePanel>
  );
};

export default LayerGetFeaturesInfo;

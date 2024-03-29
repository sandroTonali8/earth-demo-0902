import useUrlState from "@ahooksjs/use-url-state";
import { Collapse, Spin } from "@douyinfe/semi-ui";
import { Cartographic, ImageryLayer } from "cesium";
import { isEqual } from "lodash";
import { useEffect, useMemo, useState } from "react";

import { DragablePanel } from "@/components/DragablePanel";
import { eventEmitter } from "@/event";
import useT from "@/hooks/use-t";
import { clearHeighLightGeo, getLevel, heighLightGeojson } from "@/utils/map";
import { cn } from "@/utils/shadcn";

import QueryResultCard from "./QueryResultCard";

import type { Layer } from "@/typings/layer";
import type { ImageryLayerFeatureInfo, Viewer } from "cesium";

const { Panel } = Collapse;

export interface LayerGetFeaturesInfoProps {
  layers: Layer.layerManageItem[];
  viewer: Viewer;
}

export default function LayerGetFeaturesInfo({
  layers,
  viewer,
}: LayerGetFeaturesInfoProps) {
  const t = useT("map.spatialQuery");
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
  const [imageLayerIds, setImageLayerIds] = useState<string[]>([]);
  const [openRightPanel, setRightPanel] = useState<boolean>(false);

  useEffect(() => {
    const result: string[] = [];
    layers.map((layer) => {
      if (
        layer.show &&
        layer.layerObj.instance instanceof ImageryLayer &&
        ["wms", "wmts", "arcgis", "tiff"].indexOf(layer.layer.method) !== -1
      ) {
        result.push(layer.id);
      }
    });
    if (!isEqual(imageLayerIds, result)) {
      setImageLayerIds(result);
    }
  }, [layers]);

  useEffect(() => {
    eventEmitter.on("open_RightPanel", () => {
      setRightPanel(true);
    });
    eventEmitter.on("close_RightPanel", () => {
      setRightPanel(false);
    });
    return () => {
      eventEmitter.off("open_RightPanel");
      eventEmitter.off("close_RightPanel");
    };
  }, []);

  useEffect(() => {
    const ImageLayer = layers.filter((item) => imageLayerIds.includes(item.id));
    if (!pos || !viewer || ImageLayer.length === 0) {
      setFeaturesInfo([]);
      setVisible(false);
      return;
    }
    setLoading(true);
    const level = getLevel(viewer);
    const cartographic = Cartographic.fromDegrees(pos[0], pos[1]);
    const promise = ImageLayer.map(async (item) => {
      const provider = item.layerObj.instance.imageryProvider;
      const xy = provider.tilingScheme.positionToTileXY(cartographic, level);
      const res = await provider.pickFeatures(
        xy.x,
        xy.y,
        level,
        cartographic.longitude,
        cartographic.latitude,
      );
      return {
        layer: item,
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
  }, [pos, imageLayerIds]);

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
      className={cn(
        "semi-always-dark absolute top-14 z-10 w-80 p-2 bg-component-background shadow-lg rounded-lg",
        openRightPanel ? "right-[22.125rem]" : "right-28",
      )}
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
          <div className="text-white/80">{t("noData")}</div>
        ) : (
          <Collapse accordion activeKey={activeKey} onChange={setActiveKey}>
            {featuresInfo.map((item) => (
              <Panel
                itemKey={item.layer.id}
                header={<h3 className="break-words">{item.layer.layerName}</h3>}
                className="!border-none"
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
}

import { IconInfoCircle } from "@douyinfe/semi-icons";
import { Button, Popover, Typography } from "@douyinfe/semi-ui";
import classNames from "classnames";
import { useAtom } from "jotai";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import Icons from "@/components/Icons";
import Tooltip from "@/components/Tooltip";
import { splitLayersAtom } from "@/globals/splitLayers";
import { viewerAtom } from "@/globals/viewer";
import { useLayer } from "@/hooks/use-layer";
import useT from "@/hooks/use-t";
import LayerSplitTool from "@/utils/cesiumWidget/LayerSplit";

import styles from "./index.module.scss";

import type { Layer } from "@/typings/layer";

const { Text } = Typography;

export default function LayerSplit() {
  const t = useT("map.layerSplit");
  const [viewer] = useAtom(viewerAtom);
  const [splitLayers, setSplitLayers] = useAtom(splitLayersAtom);

  const SplitTool = useRef<LayerSplitTool>();
  const [left, setLeft] = useState(50);
  const { allLayers, moveLayerById } = useLayer();

  const imageryLayer = useMemo(() => {
    return allLayers.filter((layer) => {
      return ["tiff", "wms", "tms", "wmts"].includes(layer.layer.method);
    });
  }, [allLayers]);

  const rightLayers = useCallback(() => {
    return imageryLayer.filter(
      (item) => !splitLayers.find((layer) => layer.id === item.id),
    );
  }, [imageryLayer, splitLayers]);

  const moveLayer = (layer: Layer.layerManageItem, type: "add" | "remove") => {
    if (setSplitLayers) {
      if (type === "add") {
        const ids = [...splitLayers.map((item) => item.id), layer.id];
        setSplitLayers(
          imageryLayer.filter((item) => ids.find((id) => item.id === id)),
        );
      }
      if (type === "remove") {
        setSplitLayers(
          splitLayers.filter((item) => item.layerName !== layer.layerName),
        );
      }
    }
  };

  useEffect(() => {
    if (!viewer || viewer.isDestroyed()) return;

    SplitTool.current = new LayerSplitTool(
      viewer,
      "slider",
      splitLayers.map((item) => item.layerObj),
      setLeft,
    );
    return () => {
      SplitTool.current?.destroy();
    };
  }, []);

  useEffect(() => {
    if (splitLayers.length === 0) {
      SplitTool.current?.stop();
    }
    if (SplitTool.current) {
      SplitTool.current.layers = splitLayers.map(
        (item) => item.layerObj.instance as any,
      );
    }
  }, [splitLayers]);

  useEffect(() => {
    if (splitLayers.length && setSplitLayers) {
      const newLayers = imageryLayer.filter((layer) =>
        splitLayers.find((item) => item.id === layer.id),
      );
      setSplitLayers(newLayers);
    }
  }, [allLayers]);

  const content = (
    <div
      className={styles.handlerContainer}
      onMouseDown={(e) => {
        e.preventDefault();
        e.stopPropagation();
      }}
    >
      <div className={styles.layerNames}>
        {splitLayers.map((layer, index) => (
          <div
            key={layer.layerName}
            className={styles.layer}
            onClick={() => moveLayer(layer, "remove")}
            title={t("cancelSplit")}
          >
            {layer.layerName}
            {index === 0 &&
              imageryLayer.length > 0 &&
              imageryLayer[0].id !== splitLayers[0].id && (
                <Popover
                  content={
                    <div className="p-1 text-xs bg-component-background text-white rounded shadow">
                      {t("coverLeft")}{" "}
                      <strong> {imageryLayer[0].layerName} </strong>
                      {t("coverRight")}
                    </div>
                  }
                  position="bottom"
                >
                  <Text
                    icon={<IconInfoCircle />}
                    style={{
                      width: 20,
                      height: 20,
                      marginLeft: 10,
                    }}
                    type="danger"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      moveLayerById(splitLayers[0].id, imageryLayer[0].id);
                    }}
                  />
                </Popover>
              )}
          </div>
        ))}
      </div>
      <div className={styles.layerNames}>
        {rightLayers().map((layer) => (
          <div
            key={layer.layerName}
            className={styles.layer}
            onClick={() => moveLayer(layer, "add")}
            title={t("add2Split")}
          >
            {layer.layerName}
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <>
      <div className={styles.split} id="slider">
        <Popover
          content={content}
          position="bottom"
          getPopupContainer={() =>
            document.getElementById("fakeHandler") ?? document.body
          }
        >
          <div className={styles.handler} />
        </Popover>
      </div>
      <div
        className={styles.fakeHandler}
        id="fakeHandler"
        style={{ left: left + "%" }}
      />
    </>
  );
}

export function LayerCompareBtn() {
  const { allLayers } = useLayer();
  const [splitLayers, setSplitLayers] = useAtom(splitLayersAtom);

  const imageryLayer = useMemo(() => {
    return allLayers.filter((layer) => {
      return ["tiff", "wms", "tms", "wmts"].includes(layer.layer.method);
    });
  }, [allLayers]);

  const active = splitLayers.length > 0;
  const disable = imageryLayer.length === 0;
  const t = useT("map.layerSplit");

  if (disable) return null;

  return (
    <Tooltip
      content={
        disable
          ? t("noLayerCompare")
          : active
            ? t("exitLayerCompare")
            : t("layerCompare")
      }
    >
      <div
        className={classNames(
          "cesium-button",
          "cesium-toolbar-button",
          active && "!bg-primary",
          disable && "disable",
        )}
        onClick={() => setSplitLayers(active ? [] : [imageryLayer[0]])}
      >
        <Icons.LayerCompare className="-rotate-90" />
      </div>
    </Tooltip>
  );
}

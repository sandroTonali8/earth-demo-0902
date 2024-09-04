import clsx from "clsx";
import { useAtom } from "jotai";
import { useCallback, useState } from "react";

import Icons from "@/components/Icons";
import { albumAtom } from "@/globals/album";
import { reporterAtom } from "@/globals/reporter";
import { useDataSet } from "@/hooks/use-dataset";
import { useLayer } from "@/hooks/use-layer";
import useT from "@/hooks/use-t";
import { cn } from "@/utils/shadcn";

import styles from "./index.module.scss";

import { TreeData } from ".";

import type { Layer } from "@/typings/layer";

interface DataSetItemPropsType {
  setItem: API.DataSet;
  hideLayerPlayer?: boolean;
}

const DataSetItem = ({ setItem, hideLayerPlayer }: DataSetItemPropsType) => {
  const [showRender, setShowRender] = useState(true);
  const [checkingKeys, setCheckingKeys] = useState<string[]>([]);
  const { dataSet, removeDataSetById } = useDataSet();
  const { allLayers, addLayer, removeLayer, removeLayerByIds } = useLayer();
  const [album, setAlbum] = useAtom(albumAtom);
  const [reporter, setReporter] = useAtom(reporterAtom);

  const t = useT("dataSetManage");

  const iconStyle =
    "p-[2px] hover:bg-gray-700 hover:border-3 hover:border-semi-color-text-0 hover:rounded-md";

  const findDataSetLayersById = (id: string) => {
    return dataSet.find((item) => item.id === id)?.layers ?? [];
  };
  const onCheck = async (dataSetId: string, id: string, checked: boolean) => {
    reporter?.sendClkEvent("clk", "EarthExplorer_layerManage_addLayer", {
      dataSetId,
      checked,
    });
    const checking = checkingKeys.includes(id);
    if (checking) return;
    if (checked) {
      setCheckingKeys((old) => [...old, id]);
      const checkedLayer = dataSet
        .filter((item) => item.id === dataSetId)[0]
        .layers.filter((layer) => layer.id === id)[0];
      await addLayer(checkedLayer, {
        zoom: false,
      });
      setCheckingKeys((old) => old.filter((item) => item !== id));
    } else {
      removeLayer(id, {
        showMessage: true,
      });
      setCheckingKeys((old) => old.filter((item) => item !== id));
    }
  };
  const checkedKeys = useCallback(
    (layers: Layer.Layer[] | undefined) => {
      const keys: string[] = [];
      if (!layers) return keys;
      allLayers.map((layer) => {
        if (layers.find((item) => item.id === layer.id)) {
          keys.push(layer.id);
        }
      });
      return keys;
    },
    [allLayers],
  );

  const startVideo = (event: any, dataSetId: string) => {
    event.stopPropagation();
    const dataSetLayers = findDataSetLayersById(dataSetId);
    const loadedKeys = checkedKeys(dataSetLayers);
    removeLayerByIds(loadedKeys, { showMessage: false });
    setAlbum({
      id: dataSetId,
      layers: dataSetLayers,
    });
  };

  return (
    <div className={styles.dataSetItem}>
      <div
        className={cn(styles.header, "group")}
        style={{
          color: showRender
            ? "var(--semi-color-text-0)"
            : "var(--semi-color-text-2)",
        }}
        onClick={() => {
          reporter?.sendClkEvent(
            "clk",
            "EarthExplorer_layerManage_panelChange",
            {
              setItemId: setItem.id,
              show: !showRender,
            },
          );
          setShowRender((oldval) => !oldval);
        }}
      >
        <div className="cursor-pointer flex items-center gap-2 text-white">
          {!hideLayerPlayer ? (
            <div
              className={cn(iconStyle)}
              title={album.id ? t("stop_dataset") : t("play_dataset")}
            >
              {album.id ? (
                <Icons.Stop
                  onClick={(event) => {
                    event.stopPropagation();
                    reporter?.sendClkEvent(
                      "clk",
                      "EarthExplorer_layerManage_stopDataSet",
                      { setItemId: setItem.id },
                    );
                    setAlbum({
                      id: "",
                      layers: [],
                    });
                  }}
                />
              ) : (
                <Icons.Play
                  onClick={(event) => {
                    reporter?.sendClkEvent(
                      "clk",
                      "EarthExplorer_layerManage_playDataSet",
                      { setItemId: setItem.id },
                    );
                    startVideo(event, setItem.id);
                  }}
                />
              )}
            </div>
          ) : null}
          <div className="truncate w-36" title={setItem.name}>
            {setItem.name}
          </div>
        </div>
        <div className={styles.tools}>
          <div
            className={cn(
              iconStyle,
              "child-container hidden group-hover:block duration-300",
            )}
            title={t("remove_dataset")}
          >
            <Icons.DeleteBtn
              onClick={() => {
                reporter?.sendClkEvent(
                  "clk",
                  "EarthExplorer_layerManage_removeDataSet",
                  { setItemId: setItem.id },
                );
                removeDataSetById(setItem.id);
              }}
            />
          </div>
          <div className={cn(iconStyle)}>
            <Icons.ExpandBtn
              className={!showRender ? styles.rotateIcon : styles.normalIcon}
            />
          </div>
        </div>
      </div>
      <div
        className={clsx(styles.legendContainer, {
          [styles.open]: showRender,
        })}
      >
        <TreeData
          checkedKeys={checkedKeys(setItem.layers as any)}
          checkingKeys={checkingKeys}
          onCheck={(key, checked) => onCheck(setItem.id, key, checked)}
          key={setItem.id}
          treeData={setItem.layers.map((layer) => ({
            label: (
              <div
                className={styles.dataSetTitle}
                title={layer.layerName}
                key={layer.id}
              >
                <span
                  className={cn(
                    styles.layerName,
                    checkedKeys(setItem.layers as any).includes(layer.id)
                      ? "text-white"
                      : "",
                  )}
                >
                  {layer.layerName}
                </span>
              </div>
            ),
            key: layer.id,
          }))}
        />
      </div>
    </div>
  );
};

export default DataSetItem;

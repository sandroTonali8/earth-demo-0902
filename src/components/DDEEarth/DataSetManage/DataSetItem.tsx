import clsx from "clsx";
import { useAtom } from "jotai";
import { useCallback, useState } from "react";

import Icons from "@/components/Icons";
import { albumAtom } from "@/globals/album";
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
  const [play, setPlay] = useState(false);
  const [checkingKeys, setCheckingKeys] = useState<string[]>([]);
  const { dataSet, removeDataSetById } = useDataSet();
  const { allLayers, addLayer, removeLayer, removeLayerByIds } = useLayer();
  const [, setAlbum] = useAtom(albumAtom);

  const t = useT("dataSetManage");

  const iconStyle =
    "p-[2px] hover:bg-gray-700 hover:border-3 hover:border-semi-color-text-0 hover:rounded-md";

  const findDataSetLayersById = (id: string) => {
    return dataSet.find((item) => item.id === id)?.layers ?? [];
  };
  const onCheck = async (dataSetId: string, id: string, checked: boolean) => {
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
    setPlay(!play);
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
        onClick={() => setShowRender((oldval) => !oldval)}
      >
        <div className="cursor-pointer flex items-center gap-2 text-white">
          {!hideLayerPlayer ? (
            <div
              className={cn(iconStyle)}
              title={play ? t("stop_dataset") : t("play_dataset")}
            >
              {play ? (
                <Icons.Stop
                  onClick={(event) => {
                    event.stopPropagation();
                    setAlbum({
                      id: "",
                      layers: [],
                    });
                    setPlay(!play);
                  }}
                />
              ) : (
                <Icons.Play
                  onClick={(event) => {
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

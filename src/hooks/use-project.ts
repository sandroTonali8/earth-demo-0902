import useUrlState from "@ahooksjs/use-url-state";
import { Toast } from "@douyinfe/semi-ui";
import { Cartesian2, Cartesian3, Matrix4, SceneMode } from "cesium";
import { useAtom } from "jotai";
import { useEffect, useState } from "react";
import { flushSync } from "react-dom";
import { useSWRConfig } from "swr";

import { eventEmitter } from "@/event";
import { albumAtom } from "@/globals/album";
import { earthConfigAtom, rightEarthConfigAtom } from "@/globals/config";
import { doubleEarth, earth } from "@/globals/earth";
import { geotimeAtom } from "@/globals/geotime";
import { doubleLayerItemsAtom, layerItemsAtom } from "@/globals/layerItems";
import { loadingProjectId, projectAtom } from "@/globals/project";
import { splitLayersAtom } from "@/globals/splitLayers";
import {
  buildOrUpdateProject,
  deleteProject,
  getProject,
} from "@/services/project";
import { safeJSONParse } from "@/utils/json";
import { preHandleUrlAtom } from "@/utils/preHandleLayer";

import { useDataSet } from "./use-dataset";
import { useLayer } from "./use-layer";
import useT from "./use-t";

import type { Layer } from "@/typings/layer";
import type { Earth } from "@/utils/dde-earth";

export const useProject = () => {
  const [queryParams, setQueryParams] = useUrlState();
  const [activeProject, setActiveProject] = useAtom(projectAtom);
  const [geoTime, setGeoTime] = useAtom(geotimeAtom);
  const { allLayers, addLayer, removeLayerByIds } = useLayer();
  const {
    allLayers: allDoubleLayers,
    addLayer: addDoubleLayer,
    removeLayerByIds: removeDoubleLayerByIds,
  } = useLayer({
    earth: doubleEarth,
    atom: doubleLayerItemsAtom,
  });
  const { dataSet, addDataSet, removeAllDataSet } = useDataSet();
  const [splitLayers, setSplitLayers] = useAtom(splitLayersAtom);
  const [album, setAlbum] = useAtom(albumAtom);
  const [earthConfig, setEarthConfig] = useAtom(earthConfigAtom);
  const [rightEarthConfig, setRigthEarthConfig] = useAtom(rightEarthConfigAtom);
  const [loadingId, setLoadingId] = useAtom(loadingProjectId);
  const t = useT("saveData");

  function getCesiumEnv(ee?: Earth) {
    if (!ee) return undefined;
    const { position, heading, pitch, roll, positionCartographic } =
      ee.viewer.camera;
    const viewCenter = new Cartesian2(
      Math.floor(ee.viewer.canvas.clientWidth / 2),
      Math.floor(ee.viewer.canvas.clientHeight / 2),
    );
    // Given the pixel in the center, get the world position
    const centerPosition = ee.viewer.scene.camera.pickEllipsoid(viewCenter);
    return {
      sceneMode: ee.viewer.scene.mode,
      centerPosition,
      height: positionCartographic.height,
      camera: {
        destination: position,
        orientation: {
          heading,
          pitch,
          roll,
        },
      },
    };
  }

  function resetCesiumEvn(
    ee: Earth | undefined,
    value: ReturnType<typeof getCesiumEnv>,
  ) {
    if (!ee || !value) return;

    if (value.sceneMode === SceneMode.SCENE2D) {
      ee.viewer.scene.morphTo2D(0);
    }
    if (value.sceneMode === SceneMode.COLUMBUS_VIEW) {
      ee.viewer.scene.morphToColumbusView(0);
    }
    if (ee.viewer.scene.mode !== SceneMode.SCENE3D && value.centerPosition) {
      ee.viewer.camera.lookAt(
        value.centerPosition,
        new Cartesian3(0, 0, value.height),
      );
      ee.viewer.scene.camera.lookAtTransform(Matrix4.IDENTITY);
    } else {
      ee.viewer.scene.camera.setView({
        destination: value.camera.destination,
        orientation: value.camera.orientation,
      });
    }
  }

  function getContent() {
    const datasets = [...dataSet];
    datasets.forEach((item) => {
      item.layers = item.originLayers ?? [];
      delete item.originLayers;
    });

    const content = {
      search: { ...queryParams, projectId: undefined } as any,
      layers: [allLayers, allDoubleLayers].map((layers) =>
        layers
          .map((layer) => ({
            layer: {
              ...layer.originLayer,
              renderOptions: layer.layerObj.renderOptions,
            },
            show: layer.show,
          }))
          .reverse(),
      ),
      datasets: datasets.map((item) =>
        judgeLayerTemporary(item.layers[0]) ? item.id : item,
      ),
      splitLayer: splitLayers.map((layer) => layer.id),
      album: album.id,
      config: [earthConfig, rightEarthConfig],
      geoTime: geoTime,
      camera: getCesiumEnv(earth),
    };

    return content;
  }

  async function resetAllContent(search?: any) {
    const newSearch = {
      double: undefined,
      deepTimeGeo: undefined,
      reconstructType: undefined,
      legend: undefined,
      lon: undefined,
      lat: undefined,
      profileMap: undefined,
      line: undefined,
      dataset: undefined,
      ...search,
    };
    setQueryParams(newSearch);
    await removeLayerByIds(
      allLayers.map((layer) => layer.id),
      { showMessage: false },
    );
    await removeDoubleLayerByIds(
      allDoubleLayers.map((layer) => layer.id),
      { showMessage: false },
    );
    await removeAllDataSet({ showMessage: false });
    setSplitLayers([]);
    setGeoTime({ start: 0, end: 0, name: "Phanerozoic" });
    setAlbum({
      id: "",
      layers: [],
    });
    earth?.resetView();
  }

  // 判断图层是否是临时oss文件
  function judgeLayerTemporary(layer: Layer.Layer) {
    if (!layer) return false;
    if (
      ["tiff", "geojson"].includes(layer.method) &&
      (layer.url as string).toLocaleLowerCase().includes("expires") &&
      !isNaN(+layer.id)
    ) {
      return true;
    }
    return false;
  }

  async function handleLayer(layer: Layer.Layer) {
    if (judgeLayerTemporary(layer)) {
      const newLayer = (await preHandleUrlAtom({
        id: layer.id,
        type: "dataAtom",
      })) as Layer.Layer;
      layer.url = newLayer.url;
    }
  }

  async function applyContent(content: ReturnType<typeof getContent>) {
    const {
      search,
      layers,
      datasets,
      splitLayer,
      album,
      config,
      geoTime,
      camera,
    } = content;
    await flushSync(async () => {
      await resetAllContent(search);
    });
    for (const layer of layers[0]) {
      await handleLayer(layer.layer);
      const layerItem = await addLayer(layer.layer, {
        show: layer.show,
        showMessage: false,
        zoom: false,
        autoOpenLegend: false,
      });
      if (layerItem && splitLayer.includes(layerItem.id)) {
        setSplitLayers((old) => [...old, layerItem]);
      }
    }

    for (const layer of layers[1]) {
      await handleLayer(layer.layer);
      await addDoubleLayer(layer.layer, {
        show: layer.show,
        showMessage: false,
        zoom: false,
        autoOpenLegend: false,
      });
    }

    await Promise.all(
      datasets.map(async (item) => {
        const dataset =
          typeof item === "object"
            ? item
            : ((await preHandleUrlAtom({
                type: "dataSet",
                id: item,
              })) as API.DataSet);
        await addDataSet(dataset, { showMessage: false, addTopLayer: false });
        if (dataset.id === album)
          setAlbum({ id: album, layers: dataset.layers });
      }),
    );
    setGeoTime(geoTime);
    setEarthConfig(config[0]);
    setRigthEarthConfig(config[1]);
    setTimeout(
      () => {
        resetCesiumEvn(earth, camera);
      },
      search.double === "true" ? 1000 : 0,
    );
  }

  const create = async (data: Partial<API.BuildProjectParams>) => {
    const content = JSON.stringify(getContent());
    return buildOrUpdateProject({
      desc: "",
      thumbnail: "",
      tags: [],
      privilege: false,
      ...data,
      name: data.name ?? "unnamed",
      content,
    }).then((res) => {
      eventEmitter.emit("refresh_projectList");
      if (res.code === 200) {
        Toast.success(t("saveSuccess"));
      }
    });
  };

  const update = async (
    data: Partial<API.BuildProjectParams>,
    overlapContent = false,
  ) => {
    if (overlapContent) {
      data.content = JSON.stringify(getContent());
    }
    return buildOrUpdateProject(data as any).then((res) => {
      eventEmitter.emit("refresh_projectList");
      if (res.code === 200) {
        Toast.success(t("updateSuccess"));
      }
    });
  };

  const deleteProj = async (id: string) => {
    const res = await deleteProject(id);
    eventEmitter.emit("refresh_projectList");
    return res;
  };

  async function setProject(proj: string | undefined | API.ProjectConfig) {
    try {
      if (typeof proj === "object") {
        setActiveProject(proj);
        await applyContent(safeJSONParse(proj.content) as any);
        return;
      } else if (proj !== undefined) {
        setLoadingId(proj);
        const res = await getProject(proj);
        if (res.data) {
          await applyContent(safeJSONParse(res.data.content) as any);
          setActiveProject(res.data);
          Toast.success(t("switchSuccess", { name: res.data.name }));
          setLoadingId(undefined);
        }
      } else {
        resetAllContent();
        setActiveProject(undefined);
      }
    } catch (e: any) {
      Toast.error(e);
      setLoadingId(undefined);
    }
  }

  return {
    project: activeProject,
    setProject,
    create,
    update,
    deleteProj,
    getContent,
    resetAllContent,
    applyContent,
    loadingId,
  };
};

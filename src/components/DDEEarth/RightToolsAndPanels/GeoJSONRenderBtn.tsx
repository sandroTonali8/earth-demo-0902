import useUrlState from "@ahooksjs/use-url-state";
import { Popover } from "@douyinfe/semi-ui";
import {
  Color,
  ConstantProperty,
  GeoJsonDataSource,
  ScreenSpaceEventHandler,
  ScreenSpaceEventType,
} from "cesium";
import {
  type GeoJsonRenderConfig,
  renderGeoJson,
  updateDataSourcePosition,
} from "cesium-extends";
import { useAtom } from "jotai";
import { useEffect, useMemo, useRef } from "react";

import Icon from "@/components/Icons";
import { getEarth } from "@/globals/earth";
import { earthAtom } from "@/globals/viewer";
import useT from "@/hooks/use-t";

import BigToolBtn from "./BigToolBtn";

import type { Earth } from "@/utils/dde-earth";
import type { Entity } from "cesium";
import type { Cartesian2, DataSource } from "cesium";

async function addGeojsonByDataSource(
  earth: Earth,
  url: string,
  config: GeoJsonRenderConfig,
) {
  const dataSource: DataSource = await GeoJsonDataSource.load(url, {
    clampToGround: false,
  });
  updateDataSourcePosition(dataSource);
  await renderGeoJson(dataSource, config);
  await earth.viewer.dataSources.add(dataSource);
  return dataSource;
}

const geoJsonConfig: GeoJsonRenderConfig = {
  type: "polygon",
  style: {
    type: "single",
    config: {
      color: "rgba(255,165,0,0.3)",
      "outline-color": "black",
      "outline-width": 2,
      opacity: 1,
    },
  },
};
const ChinaGeoJsonConfig: GeoJsonRenderConfig = {
  type: "polygon",
  style: {
    type: "single",
    config: {
      color: "rgb(176, 176, 176)",
      "outline-color": "rgb(195, 23, 23)",
      "outline-width": 3,
      opacity: 1.0,
    },
  },
};

function resetHighlight(
  highlightedEntityRef: React.MutableRefObject<Entity | null>,
) {
  if (highlightedEntityRef.current && highlightedEntityRef.current.polygon) {
    highlightedEntityRef.current.polygon.outlineWidth = new ConstantProperty(1);
    highlightedEntityRef.current.polygon.outlineColor = new ConstantProperty(
      Color.BLACK,
    );
    highlightedEntityRef.current = null;
  }
}

const initHandler = (
  earth: Earth,
  handler: ScreenSpaceEventHandler,
  /* highlightedEntityRef: React.MutableRefObject<Entity | null>, */
) => {
  handler.setInputAction((e: { position: Cartesian2 }) => {
    const pickedObj = earth?.viewer.scene.pick(e.position);
    //console.log(e, pickedObj);
    if (pickedObj) {
      // 添加一个跟随鼠标的提示框：
      switch (pickedObj.id.name) {
        case "Nigeria":
          window.open("https://nigerialex.geolex.org/index.php");
          break;
        case "Niger":
          window.open("https://nigerlex.geolex.org/");
          break;
        case "Senegal basin":
          window.open(
            "https://africalex.geolex.org/index.php?search=&lithoSearch=&fossilSearch=&searchtype=Period&filterperiod=All&agefilterstart=&agefilterend=&filterprovince%5B%5D=Senegal+Basin",
          );
          break;
        case "Karoo basin":
          window.open(
            "https://africalex.geolex.org/index.php?search=&lithoSearch=&fossilSearch=&searchtype=Period&filterperiod=All&agefilterstart=&agefilterend=&filterprovince%5B%5D=Karoo+Basin",
          );
          break;
        case "Congo basin":
          window.open(
            "https://africalex.geolex.org/index.php?search=&lithoSearch=&fossilSearch=&searchtype=Period&filterperiod=All&agefilterstart=&agefilterend=&filterprovince%5B%5D=Central+Africa%3A+Congo+basin+General",
          );
          break;
        case "Upper Egypt basin":
          window.open(
            "https://africalex.geolex.org/index.php?search=&lithoSearch=&fossilSearch=&searchtype=Period&filterperiod=All&agefilterstart=&agefilterend=&filterprovince%5B%5D=Northern+Africa%3A+Upper+Egypt+basin",
          );
          break;
        case "Trias/Ghadames Basin":
          window.open(
            "https://africalex.geolex.org/index.php?search=&lithoSearch=&fossilSearch=&searchtype=Period&filterperiod=All&agefilterstart=&agefilterend=&filterprovince%5B%5D=Northern+Africa%3A+Trias%2FGhadames+basin",
          );
          break;
        case "Tunisia":
          window.open(
            "https://africalex.geolex.org/index.php?search=&lithoSearch=&fossilSearch=&searchtype=Period&filterperiod=All&agefilterstart=&agefilterend=&filterprovince%5B%5D=Northern+Africa%3A+Tunisia",
          );
          break;
        case "Panama":
          window.open("https://panamalex.geolex.org/");
          break;
        case "Belgium":
          window.open(
            "https://belgiumlex.geolex.org/index.php?search=&lithoSearch=&fossilSearch=&searchtype=Period&filterperiod=All&agefilterstart=&agefilterend=&filterprovince%5B%5D=All",
          );
          break;
        case "Qatar":
          window.open("https://qatarlex.geolex.org/");
          break;
        case "Middle East Simplified":
          window.open("https://mideastlex.geolex.org/");
          break;
        case "India Plate":
          window.open("https://indplex.geolex.org/");
          break;
        case "Thai":
          window.open("https://thailex.geolex.org/");
          break;
        case "VNM":
          window.open("https://vietlex.geolex.org/");
          break;
        case "CN":
          window.open("https://chinalex.geolex.org/");
          break;
        default:
          break;
      }
    }
  }, ScreenSpaceEventType.RIGHT_CLICK);

  /*   handler.setInputAction((e: { endPosition: Cartesian2 }) => {
    const pickedObj = earth?.viewer.scene.pick(e.endPosition);
    if (pickedObj && pickedObj.id instanceof Entity) {
      const entity = pickedObj.id as Entity;
      // 仅处理特定实体（如"Nigeria"或"Niger"）
      if (
        entity.name === "Nigeria" ||
        entity.name === "Niger" ||
        entity.name === "Senegal basin" ||
        entity.name === "Karoo basin" ||
        entity.name === "Congo basin" ||
        entity.name === "Upper Egypt basin" ||
        entity.name === "Trias/Ghadames Basin" ||
        entity.name === "Tunisia" ||
        entity.name === "Panama" ||
        entity.name === "Belgium" ||
        entity.name === "Qatar" ||
        entity.name === "Middle East Simplified" ||
        entity.name === "India Plate" ||
        entity.name === "Thai" ||
        entity.name === "VNM" ||
        entity.name === "CN"
      ) {
        if (
          highlightedEntityRef.current &&
          highlightedEntityRef.current.name !== entity.name
        ) {
          resetHighlight(highlightedEntityRef); // 恢复之前高亮
          highlightedEntityRef.current = entity;
          // 设置高亮样式
          if (highlightedEntityRef.current.polygon) {
            highlightedEntityRef.current.polygon.height = new ConstantProperty(
              0,
            );
            highlightedEntityRef.current.polygon.outline = new ConstantProperty(
              true,
            );
            highlightedEntityRef.current.polygon.outlineWidth =
              new ConstantProperty(10);
            highlightedEntityRef.current.polygon.outlineColor =
              new ConstantProperty(Color.YELLOW);
          }
        }
      }
    } else {
      resetHighlight(highlightedEntityRef);
    }
  }, ScreenSpaceEventType.MOUSE_MOVE); */
};
const removeHanlder = (
  earth: Earth,
  handler: ScreenSpaceEventHandler,
  /*   highlightedEntityRef: React.MutableRefObject<Entity | null>, */
) => {
  handler.removeInputAction(ScreenSpaceEventType.RIGHT_CLICK);
  /*   handler.removeInputAction(ScreenSpaceEventType.MOUSE_MOVE); */
  /*   highlightedEntityRef.current = null; */
};

export default function GeojsonRenderBtn() {
  const t = useT("map.menu");
  const [queryParams, setQueryParams] = useUrlState<Record<string, any>>({});
  const [earth] = useAtom(earthAtom);
  const handler = useRef<ScreenSpaceEventHandler | null>(null);
  const geojsonDataSource = useRef<DataSource | null>(null);
  const highlightedEntityRef = useRef<Entity | null>(null);
  const needGeojsonRender = useMemo(() => {
    return queryParams.geojsonRender === "true" ? true : false;
  }, [queryParams]);

  useEffect(() => {
    if (earth) {
      if (needGeojsonRender && !geojsonDataSource.current) {
        addGeojsonByDataSource(
          earth,
          "/geojson/Africalex-inter-linking_V3_29mar2025.geojson",
          geoJsonConfig,
        ).then((ds) => {
          geojsonDataSource.current = ds;
        });
        handler.current = new ScreenSpaceEventHandler(
          earth?.viewer.scene.canvas,
        );
        initHandler(earth, handler.current);
      } else if (geojsonDataSource.current) {
        earth?.viewer.dataSources.remove(geojsonDataSource.current);
        geojsonDataSource.current = null;
        earth?.viewer.scene.requestRender();
        removeHanlder(earth, handler.current!);
      }
    }

    return () => {
      if (geojsonDataSource.current) {
        earth?.viewer.dataSources.remove(geojsonDataSource.current);
        geojsonDataSource.current = null;
        earth?.viewer.scene.requestRender();
      }
      if (earth && handler.current) removeHanlder(earth, handler.current!);
    };
  }, [needGeojsonRender, earth]);

  return (
    <>
      <BigToolBtn
        active={needGeojsonRender}
        icon={<Icon.GeojsonBtn />}
        hideTitle={true}
        title={""}
        onClick={() => {
          if (needGeojsonRender) {
            setQueryParams({
              geojsonRender: undefined,
            });
          } else {
            setQueryParams({
              geojsonRender: true,
            });
          }
        }}
      />
      {needGeojsonRender && (
        <div className="absolute left-[-230px] w-[270px] bottom-[-50px] p-[10px] text-white bg-primary rounded-lg select-none flex justify-center">
          {t("visitGeoLex")}
        </div>
      )}
    </>
  );
}

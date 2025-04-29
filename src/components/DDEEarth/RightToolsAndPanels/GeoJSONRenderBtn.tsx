import useUrlState from "@ahooksjs/use-url-state";
import {
  Cartographic,
  Math as CesiumMath,
  Color,
  ConstantProperty,
  Entity,
  GeoJsonDataSource,
  JulianDate,
  Property,
} from "cesium";
import { EntityCollection } from "cesium";
import { type GeoJsonRenderConfig, renderGeoJson } from "cesium-extends";
import { useAtom } from "jotai";
import { useEffect, useMemo, useRef } from "react";

import Icon from "@/components/Icons";
import { lexPositionAtom, lexPropertyAtom } from "@/globals/geolex";
import { earthAtom } from "@/globals/viewer";
import useT from "@/hooks/use-t";

import BigToolBtn from "./BigToolBtn";

import type { Subscriber } from "@/utils/EarthPlugins/recommend-plugins";
import type { Earth } from "@/utils/dde-earth";
import type { DataSource, PropertyBag } from "cesium";
import type { MoveResult } from "../EntityPickQuery";

async function addGeojsonByDataSource(
  earth: Earth,
  url: string,
  config: GeoJsonRenderConfig,
) {
  const dataSource: DataSource = await GeoJsonDataSource.load(url, {
    clampToGround: false,
  });
  // updateDataSourcePosition(dataSource);
  await renderGeoJson(dataSource, config);
  await earth.viewer.dataSources.add(dataSource);
  return dataSource;
}

const geoJsonConfig: GeoJsonRenderConfig = {
  type: "polygon",
  style: {
    type: "single",
    config: {
      color: "rgb(234, 234, 234)",
      "outline-color": "black",
      "outline-width": 2,
      opacity: 0.4,
    },
  },
};

export default function GeojsonRenderBtn() {
  const t = useT("map.menu");
  const [queryParams, setQueryParams] = useUrlState<Record<string, any>>({});
  const [earth] = useAtom(earthAtom);
  const geojsonDataSource = useRef<DataSource | null>(null);
  const [selectedProperty, setSelectedProperty] = useAtom(lexPropertyAtom);
  const outlineEntities = useRef<EntityCollection | null>(null);
  const [position, setPosition] = useAtom(lexPositionAtom);
  const eventOn = useRef<boolean>(false);
  const needGeojsonRender = useMemo(() => {
    return queryParams.geojsonRender === "true" ? true : false;
  }, [queryParams]);

  const onGeoLexMapClick = (move: Subscriber.EventArgs, result: MoveResult) => {
    //console.log(move, result);
    if (earth && result && move.position) {
      const pick = earth?.viewer.camera.pickEllipsoid(
        move.position,
        earth.viewer.scene.globe.ellipsoid,
      );
      if (pick) {
        const lonlatCopy = Cartographic.fromCartesian(
          pick,
          earth.viewer.scene.globe.ellipsoid,
        );
        //console.log(lonlatCopy);
        setPosition([
          CesiumMath.toDegrees(lonlatCopy.longitude),
          CesiumMath.toDegrees(lonlatCopy.latitude),
          lonlatCopy.height,
        ]);
      }
      const feature = result.id;
      if (feature instanceof Entity) {
        /* console.log(
          feature.properties!.NAME._value,
          feature.properties!.GEOLEX_URL._value,
          result,
        ); */
        const name = feature.properties!.NAME._value;
        outlineEntities.current?.values.forEach((entity) => {
          if (entity.properties!.NAME._value === name) entity.show = true;
          else entity.show = false;
        });
        earth.viewer.scene.requestRender();
        setSelectedProperty(feature.properties!);
      }
      return;
    }
    setPosition(null);
    setSelectedProperty(null);
  };

  useEffect(() => {
    if (selectedProperty === null) {
      if (outlineEntities.current) {
        outlineEntities.current?.values.forEach((entity) => {
          entity.show = false;
        });
        earth!.viewer.scene.requestRender();
      }
    }
  }, [selectedProperty]);

  useEffect(() => {
    if (earth) {
      if (needGeojsonRender && !geojsonDataSource.current) {
        addGeojsonByDataSource(
          earth,
          "/geojson/Africalex-inter-linking_V3_29mar2025.geojson",
          geoJsonConfig,
        ).then((ds) => {
          geojsonDataSource.current = ds;
          outlineEntities.current = new EntityCollection();
          geojsonDataSource.current.entities.values.forEach((entity) => {
            const outlineEntity = new Entity({
              show: false,
              polyline: {
                positions: entity.polygon!.hierarchy!.getValue(new JulianDate())
                  .positions,
                material: Color.fromCssColorString("#ba2525"),
                width: 3,
                clampToGround: false,
              },
              properties: entity.properties!,
            });
            outlineEntities.current!.add(
              earth!.viewer.entities.add(outlineEntity),
            );
          });
          //console.log(outlineEntities.current);
        });
        if (!eventOn.current) {
          earth?.on("LEFT_CLICK", onGeoLexMapClick);
          eventOn.current = true;
        }
      } else if (geojsonDataSource.current) {
        earth?.viewer.dataSources.remove(geojsonDataSource.current);
        geojsonDataSource.current = null;
        outlineEntities.current!.values.forEach((entity) => {
          earth!.viewer.entities.remove(entity);
        });
        outlineEntities.current = null;
        earth?.viewer.scene.requestRender();
        earth?.off("LEFT_CLICK", onGeoLexMapClick);
        eventOn.current = false;
      }
    }

    return () => {
      if (geojsonDataSource.current) {
        earth?.viewer.dataSources.remove(geojsonDataSource.current);
        geojsonDataSource.current = null;
        outlineEntities.current!.values.forEach((entity) => {
          earth!.viewer.entities.remove(entity);
        });
        outlineEntities.current = null;
        earth?.viewer.scene.requestRender();
      }
      setPosition(null);
      setSelectedProperty(null);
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
        <div className="absolute right-[50px] min-w-[200px] bottom-[-5px] p-[10px] text-white bg-primary rounded-lg select-none flex justify-center">
          {t("visitGeoLex")}
        </div>
      )}
    </>
  );
}

import { lineString, point } from "@turf/turf";
import {
  Cartesian3,
  Color,
  ConstantPositionProperty,
  ConstantProperty,
} from "cesium";
import { useEffect, useRef, useState } from "react";

import { addEarth, getEarth } from "@/globals/earth";
import { TMSPaleogeographyLayers } from "@/services/mock/layers";
import { createEarth } from "@/utils/createEarth";
import preHandleLayer from "@/utils/preHandleLayer";

import type { Earth } from "@/utils/dde-earth";
import type { Entity } from "cesium";
import type { PropsWithChildren } from "react";

export interface LineEarthProps {
  positions?: number[][];
  heightLightPos?: number[];
}

export default function LineEarth({
  positions,
  heightLightPos,
}: PropsWithChildren<LineEarthProps>) {
  const [earth, setEarth] = useState<Earth>();
  const pointRef = useRef<Entity>();

  useEffect(() => {
    let obj = getEarth("lineEarth");
    if (!obj) {
      obj = createEarth("lineEarth", {
        backgroundColor: "transparent",
        defaultViewPort: [116.3, 39.9, 5000000],
      });
      obj.layerManager.changeBaseLayer(TMSPaleogeographyLayers[0]);
      addEarth({
        name: "lineEarth",
        type: "other",
        obj,
      });
    }
    setEarth(obj);
    if (!pointRef.current) {
      pointRef.current = obj.viewer.entities.add({
        position: Cartesian3.fromDegrees(120, 30),
        point: {
          pixelSize: 5,
          color: Color.fromCssColorString("#FC4C02"),
          outlineColor: Color.WHITE,
          outlineWidth: 2,
        },
      });
      obj.viewer.scene.requestRender();
    }
  }, []);

  useEffect(() => {
    earth?.removeLayer("line");
    if (earth && positions) {
      const line = lineString(positions);
      earth.addLayer(
        {
          id: "line",
          method: "primitiveGeojson",
          url: line,
          layerName: "line",
        },
        {
          zoom: true,
        },
      );
    }

    return () => {
      earth?.removeLayer("line");
    };
  }, [positions, earth]);

  useEffect(() => {
    if (earth && pointRef.current) {
      if (heightLightPos) {
        pointRef.current.position = new ConstantPositionProperty(
          Cartesian3.fromDegrees(heightLightPos[0], heightLightPos[1]),
        );
        pointRef.current.show = true;
      } else {
        pointRef.current.show = false;
      }
      earth.viewer.scene.requestRender();
    }
  }, [earth, heightLightPos]);

  return (
    <div
      id="lineEarth"
      className="relative w-full h-full rounded bg-[#3F4B4E]"
    ></div>
  );
}

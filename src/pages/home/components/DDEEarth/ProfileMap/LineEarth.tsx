import { lineString } from "@turf/turf";
import { useEffect, useState } from "react";

import { addEarth, getEarth } from "@/globals/earth";
import { TMSPaleogeographyLayers } from "@/services/mock/layers";
import { createEarth } from "@/utils/createEarth";
import preHandleLayer from "@/utils/preHandleLayer";

import type { Earth } from "@/utils/dde-earth";
import type { PropsWithChildren } from "react";

export interface LineEarthProps {
  positions?: number[][];
}

export default function LineEarth({
  positions,
}: PropsWithChildren<LineEarthProps>) {
  const [earth, setEarth] = useState<Earth>();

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
  }, []);

  useEffect(() => {
    if (earth && positions) {
      earth?.removeLayer("line");
      const line = lineString(positions);
      preHandleLayer({
        id: "line",
        method: "geojson",
        url: line,
        layerName: "line",
      }).then((layer: any) => {
        earth.addLayer(layer, {
          zoom: true,
        });
      });
    }
  }, [positions, earth]);

  return (
    <div
      id="lineEarth"
      className="relative w-full h-full rounded bg-[#3F4B4E]"
    ></div>
  );
}

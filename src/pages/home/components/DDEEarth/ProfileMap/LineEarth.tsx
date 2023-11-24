import useUrlState from "@ahooksjs/use-url-state";
import { lineString } from "@turf/turf";
import {
  GeographicTilingScheme,
  ImageryLayer,
  UrlTemplateImageryProvider,
} from "cesium";
import { useEffect, useMemo, useState } from "react";

import { addEarth, getEarth } from "@/globals/earth";
import { createEarth } from "@/utils/createEarth";
import preHandleLayer from "@/utils/preHandleLayer";

import type { Earth } from "@/utils/dde-earth";
import type { PropsWithChildren } from "react";

export interface LineEarthProps {
  getPositions?: (positions: number[][]) => void;
}

export default function LineEarth({
  getPositions,
}: PropsWithChildren<LineEarthProps>) {
  const [queryParams] = useUrlState<Record<string, any>>();
  const [earth, setEarth] = useState<Earth>();

  const positions = useMemo(() => {
    const arr = queryParams.line?.split(",").map(Number);
    if (!arr) return undefined;
    const result = [];
    let i = 0;
    while (i < arr.length) {
      result.push([arr[i], arr[i + 1]]);
      i += 2;
    }
    getPositions?.(result);
    return result;
  }, [queryParams.line]);

  useEffect(() => {
    let obj = getEarth("lineEarth");
    if (!obj) {
      obj = createEarth("lineEarth", {
        backgroundColor: "transparent",
        baseLayer: new ImageryLayer(
          new UrlTemplateImageryProvider({
            url: "https://deep-time.org/tms/Scotese2018/04326/{z}/{x}/{reverseY}.png",
            tilingScheme: new GeographicTilingScheme(),
            maximumLevel: 3,
          }),
          {},
        ),
      });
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

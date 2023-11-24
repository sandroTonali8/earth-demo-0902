import useUrlState from "@ahooksjs/use-url-state";
import { GeoTimeScale } from "@zjugis/geo-timeline";
import { useAtom } from "jotai";
import { uniqueId } from "lodash";
import { useEffect, useRef } from "react";

import { geotimeAtom } from "@/globals/geotime";
import { getGeoTimeScale } from "@/services/geoTime";

export default function TopGeotime() {
  const [params, setParams] = useUrlState();
  const [, setGeotime] = useAtom(geotimeAtom);

  const geotimeLine = useRef<GeoTimeScale>();
  const id = uniqueId();

  useEffect(() => {
    const element = document.getElementById(id);
    if (!element?.clientWidth) return;
    element.innerHTML = "";

    const timeScale = getGeoTimeScale();

    geotimeLine.current = new GeoTimeScale(element, timeScale, {
      intervalSum: (d) => (d.leaf ? 1 : 0),
      onChange: (val) => {
        setGeotime(val.data);
        setParams({ stage: val.data.name });
      },
      height: 140,
      tickLength: 10,
      neighborWidth: 80,
    });
    if (params.stage) geotimeLine.current.stage = params.stage;
  }, []);

  return <div className="w-full h-full overflow-hidden bg-[#2B2D31]" id={id} />;
}

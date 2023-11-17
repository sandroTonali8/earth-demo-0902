import { GeoTimeScale } from "@zjugis/geo-timeline";
import { useAtom } from "jotai";
import { uniqueId } from "lodash";
import { useEffect, useRef } from "react";

import { geotimeAtom } from "@/globals/geotime";
import { getGeoTimeScale } from "@/services/geoTime";

export default function TopGeotime() {
  const [, setGeotime] = useAtom(geotimeAtom);

  const setTime = (val: { start: number; end: number }) => {
    setGeotime(val);
  };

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
        setTime({ start: val.data.start, end: val.data.end });
      },
      height: 140,
      tickLength: 10,
      neighborWidth: 80,
    });
  }, []);

  return <div className="w-full h-full overflow-hidden bg-[#2B2D31]" id={id} />;
}

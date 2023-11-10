import { GeoTimeScale } from "@zjugis/geo-timeline";
import { useAtom } from "jotai";
import { uniqueId } from "lodash";
import { useEffect, useRef } from "react";

import { geotimeAtom } from "@/globals/geotime";
import { getGeoTimeScaleByName } from "@/services/geoTime";

export default function TopGeotime() {
  const [, setGeotime] = useAtom(geotimeAtom);

  const setTime = (val: { start: number; end: number }) => {
    setGeotime(val);
  };

  const geotimeLine = useRef<GeoTimeScale>();
  const id = uniqueId();

  const renderTimeline = async (version: "2020" | "2012", scale: boolean) => {
    const element = document.getElementById(id);
    if (!element?.clientWidth) return;
    element.innerHTML = "";

    const timeScale = await getGeoTimeScaleByName(
      version === "2020" ? "GTS2020" : "GTS2012",
    );

    geotimeLine.current = new GeoTimeScale(element, timeScale.data, {
      intervalSum: (d: { leaf: any; start: number; end: number }) =>
        scale ? (d.leaf ? d.start - d.end : 0) : d.leaf ? 1 : 0,
      onChange: (val: { data: { start: any; end: any } }) => {
        setTime({ start: val.data.start, end: val.data.end });
      },
      height: 160,
      tickLength: 20,
      neighborWidth: 80,
    });
  };

  useEffect(() => {
    renderTimeline("2020", false);
  }, []);

  return (
    <div className="w-full overflow-hidden h-full relative bg-[#2B2D31]">
      <div className="absolute w-full left-0  h-[160px] top-[-26px]">
        <div className="w-full" id={id} />
      </div>
    </div>
  );
}

import { GeoTimeScale } from "@zjugis/geo-timeline";
import { uniqueId } from "lodash";
import { useEffect, useRef, useState } from "react";

import { getGeoTimeScaleByName } from "@/services/geoTime";

export default function TopGeotime() {
  const [params, setParams] = useState({
    keyword: "",
    page: 1,
    top: 0,
    base: 4000,
  });

  const setTime = (val: { start: number; end: number }) => {
    console.log("setTime", val);
  };
  const [geoTimeType, setGeoTimeType] = useState("false");
  const geotimeLine = useRef<GeoTimeScale>();
  const id = uniqueId();

  const renderTimeline = async (version: "2020" | "2012", scale: boolean) => {
    const item = document.getElementById(id);
    if (!item) return;
    item.innerHTML = "";

    const timeScale = await getGeoTimeScaleByName(
      version === "2020" ? "GTS2020" : "GTS2012",
    );

    geotimeLine.current = new GeoTimeScale(item, timeScale.data, {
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
    renderTimeline("2020", geoTimeType === "true");
  }, [geoTimeType]);

  return (
    <div className="w-full overflow-hidden h-full relative bg-[#2B2D31]">
      <div className="absolute w-full left-0  h-[160px] top-[-26px]">
        <div className="w-full" id={id} />

        {/* <GeoTime setParams={setTime} height={160} params={params} /> */}
      </div>
    </div>
  );
}

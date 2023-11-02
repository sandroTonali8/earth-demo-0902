import { GeoTimeScale } from "@zjugis/geo-timeline";
import { uniqueId } from "lodash";
import { useEffect, useRef, useState } from "react";

import { getGeoTimeScaleByName } from "@/services/geoTime";

const GeoTime = ({ setParams }) => {
  const [geoTimeType, setGeoTimeType] = useState(false);
  const [geoTimeVersion, setGeoTimeVersion] = useState<"2020" | "2012">("2020");
  const geotimeLine = useRef<GeoTimeScale>();
 
  const id = uniqueId();
  const renderTimeline = async (version: "2020" | "2012", scale: boolean) => {
    const item = document.getElementById(id);
    if (!item) return;
    item.innerHTML = "";
    const timeScale = await getGeoTimeScaleByName(
      version === "2020" ? "GTS2020" : "GTS2012",
    );
    if (timeScale?.data) {
      geotimeLine.current = new GeoTimeScale(item, timeScale.data, {
        intervalSum: (d) =>
          scale ? (d.leaf ? d.start - d.end : 0) : d.leaf ? 1 : 0,
        onChange: (val) => {
          setParams({
            base: val.data.start,
            top: val.data.end,
          });
        },
        height: 250,
        tickLength: 20,
        neighborWidth: 80,
      });
    }
  };

  useEffect(() => {
      renderTimeline(geoTimeVersion, geoTimeType);
  }, [ geoTimeType, geoTimeVersion]);

  return (
    <div>
      <div className="w-full" id={id} />
    </div>
  );
};

export default GeoTime;

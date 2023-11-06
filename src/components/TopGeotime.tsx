import { useState } from "react";

import GeoTime from "@/pages/home/components/SubjectTool/GeoTime";

export default function TopGeotime() {
  const [params, setParams] = useState({
    keyword: "",
    page: 1,
    top: 0,
    base: 4000,
  });

  const setTime = (val: { top: number; base: number }) => {
    console.log("setTime", val);
  };

  return (
    <div className="w-full overflow-hidden h-full relative bg-[#2B2D31]">
      <div className="absolute w-full left-0  h-[160px] top-[-26px]">
        <GeoTime setParams={setTime} height={160} params={params} />
      </div>
    </div>
  );
}

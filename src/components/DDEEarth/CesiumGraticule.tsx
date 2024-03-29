import useUrlState from "@ahooksjs/use-url-state";
import { useEffect, useMemo } from "react";

import { Graticule } from "@/utils/EarthPlugins/plugin-graticule";

import type { Earth } from "@/utils/dde-earth";

export default function CesiumGraticule({ earth }: { earth?: Earth }) {
  const [queryParams] = useUrlState();

  const active = useMemo(() => {
    return queryParams.graticule === "true";
  }, [queryParams.graticule]);

  useEffect(() => {
    if (active) {
      earth?.usePlugin(new Graticule());
    } else {
      earth?.removePlugin("Graticule");
    }
  }, [active]);

  return null;
}

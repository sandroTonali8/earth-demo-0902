import useUrlState from "@ahooksjs/use-url-state";
import { useMemo } from "react";

export default function useShowDoubleEarth() {
  const [queryParams] = useUrlState<Record<string, any>>({});

  const showDoubleBaseMap = useMemo(() => {
    return !(queryParams.double === "false");
  }, [queryParams.double]);

  return showDoubleBaseMap;
}

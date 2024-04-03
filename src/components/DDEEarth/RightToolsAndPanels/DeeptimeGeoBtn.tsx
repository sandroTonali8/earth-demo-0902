import useUrlState from "@ahooksjs/use-url-state";
import { useAtom } from "jotai";

import Icons from "@/components/Icons";
import { reporterAtom } from "@/globals/reporter";
import useT from "@/hooks/use-t";

import BigToolBtn from "./BigToolBtn";

export default function DeeptimeGeoBtn() {
  const t = useT("map.menu");
  const [queryParams, setQueryParams] = useUrlState<Record<string, any>>({});
  const [reporter] = useAtom(reporterAtom);

  const active = queryParams.deepTimeGeo === "true";

  return (
    <BigToolBtn
      active={active}
      hideTitle={true}
      onClick={() => {
        if (active) {
          setQueryParams({
            deepTimeGeo: undefined,
            reconstructType: undefined,
            reconstructModel: undefined,
          });
        } else {
          setQueryParams({
            deepTimeGeo: "true",
          });
        }
        reporter?.sendClkEvent("clk", "EarthExplorer_app_deepTimeGeo", {
          show: !active,
        });
      }}
      icon={<Icons.Geology className="text-lg" />}
      title={t("deepTimeGeo")}
    />
  );
}

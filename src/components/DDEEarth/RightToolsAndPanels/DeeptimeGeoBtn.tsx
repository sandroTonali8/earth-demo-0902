import useUrlState from "@ahooksjs/use-url-state";

import Icons from "@/components/Icons";
import useT from "@/hooks/use-t";

import BigToolBtn from "./BigToolBtn";

export default function DeeptimeGeoBtn() {
  const t = useT("map.menu");
  const [queryParams, setQueryParams] = useUrlState<Record<string, any>>({});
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
          });
        } else {
          setQueryParams({
            deepTimeGeo: "true",
          });
        }
      }}
      icon={<Icons.Geology className="text-lg" />}
      title={t("deepTimeGeo")}
    />
  );
}

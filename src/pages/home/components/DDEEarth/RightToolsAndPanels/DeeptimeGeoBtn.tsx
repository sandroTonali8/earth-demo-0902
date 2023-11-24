import useUrlState from "@ahooksjs/use-url-state";
import { useAtom } from "jotai";

import Icons from "@/components/Icons";
import Tooltip from "@/components/Tooltip";
import { geotimeAtom } from "@/globals/geotime";
import useT from "@/hooks/use-t";
import { cn } from "@/utils/shadcn";

export default function DeeptimeGeoBtn() {
  const t = useT("map.menu");
  const [queryParams, setQueryParams] = useUrlState<Record<string, any>>({});
  const active = queryParams.deepTimeGeo === "true";
  const [geoTime] = useAtom(geotimeAtom);

  return (
    <Tooltip content={t("deepTimeGeo")}>
      <div
        className={cn(
          "bg-component-background border-[0.5px] border-white/20 !rounded-full cursor-pointer flex items-center h-10 px-[0.125rem] parent:hover",
        )}
        onClick={() => {
          if (active) {
            setQueryParams({
              deepTimeGeo: undefined,
              age: undefined,
              reconstructType: undefined,
            });
          } else {
            setQueryParams({
              deepTimeGeo: "true",
              age: geoTime.end,
            });
          }
        }}
      >
        <div
          className={cn(
            "inline-flex cursor-pointer items-center justify-center text-sm font-medium focus:outline-none focus:bg-primary fill-white disabled:pointer-events-none disabled:opacity-50 data-[state=open]:bg-transparent relative rounded-full w-9 h-9 bg-white/[0.15] group-hover:bg-primary/80",
            active && "!bg-primary",
          )}
        >
          <Icons.Geology className="text-lg" />
        </div>
        <div className="text-white flex-1 p-[11px] text-center">
          {t("deepTimeGeo")}
        </div>
      </div>
    </Tooltip>
  );
}

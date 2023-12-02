import useUrlState from "@ahooksjs/use-url-state";
import { Tooltip } from "@douyinfe/semi-ui";

import Icons from "@/components/Icons";
import useT from "@/hooks/use-t";
import { cn } from "@/utils/shadcn";

export default function DeeptimeGeoBtn() {
  const t = useT("map.menu");
  const [queryParams, setQueryParams] = useUrlState<Record<string, any>>({});
  const active = queryParams.deepTimeGeo === "true";

  return (
    <Tooltip content={t("deepTimeGeo")}>
      <div
        className={cn(
          "!rounded-full cursor-pointer flex items-center h-10 px-[0.125rem] parent:hover",
          active && "!bg-primary",
        )}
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
        }}
      >
        <div
          className={cn(
            "inline-flex cursor-pointer items-center justify-center text-sm font-medium focus:outline-none focus:bg-primary fill-white disabled:pointer-events-none disabled:opacity-50 data-[state=open]:bg-transparent relative rounded-full w-9 h-9 group-hover:bg-primary/80",
          )}
        >
          <Icons.Geology className="text-lg" />
        </div>
        <div
          className={cn(
            "text-white flex-1 p-[11px] text-center",
            !active && "hover:!text-primary",
          )}
        >
          {t("deepTimeGeo")}
        </div>
      </div>
    </Tooltip>
  );
}

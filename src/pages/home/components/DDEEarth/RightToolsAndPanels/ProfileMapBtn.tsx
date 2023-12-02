import useUrlState from "@ahooksjs/use-url-state";
import { Tooltip } from "@douyinfe/semi-ui";
import { useState } from "react";

import Icons from "@/components/Icons";
import useT from "@/hooks/use-t";
import { cn } from "@/utils/shadcn";

import DrawLineBtn from "./drawLineBtn";

export default function ProfileMapBtn() {
  const t = useT("map.menu");
  const [queryParams, setQueryParams] = useUrlState<Record<string, any>>({});
  const active = queryParams.profileMap === "true";
  const [extend, setExtend] = useState(false);

  return (
    <Tooltip content={t("ProfileMap")}>
      <div className={cn(extend && " rounded-[22px]")}>
        <div
          className={cn(
            "!rounded-full cursor-pointer px-[0.125rem] flex items-center h-10 parent:hover",
            active && "!bg-primary",
          )}
          onClick={() => {
            if (active) {
              setQueryParams({
                profileMap: undefined,
                line: undefined,
              });
            } else {
              setExtend((old) => !old);
            }
          }}
        >
          <div
            className={cn(
              "inline-flex cursor-pointer items-center justify-center text-sm font-medium focus:outline-none focus:bg-primary fill-white disabled:pointer-events-none disabled:opacity-50 data-[state=open]:bg-transparent relative rounded-full w-9 h-9 group-hover:bg-primary/80",
              active && "!bg-primary",
            )}
          >
            <Icons.ProfileBtn className="text-lg" />
          </div>
          <div
            className={cn(
              "text-white flex-1 p-[11px] text-center hover:!text-primary",
            )}
          >
            {t("ProfileMap")}
          </div>
        </div>
        {extend && (
          <DrawLineBtn
            finishDraw={(coors: number[][]) => {
              setQueryParams({
                line: coors.join(","),
                profileMap: "true",
              });
            }}
          />
        )}
      </div>
    </Tooltip>
  );
}

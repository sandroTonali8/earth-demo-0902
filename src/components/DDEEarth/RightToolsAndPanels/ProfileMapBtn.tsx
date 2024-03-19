import useUrlState from "@ahooksjs/use-url-state";
import { useEffect, useState } from "react";

import Icons from "@/components/Icons";
import Tooltip from "@/components/Tooltip";
import useT from "@/hooks/use-t";
import { cn } from "@/utils/shadcn";

import style from "./index.module.scss";

import DrawLineBtn from "./drawLineBtn";

export default function ProfileMapBtn() {
  const t = useT("map.menu");
  const [queryParams, setQueryParams] = useUrlState<Record<string, any>>({});
  const active = queryParams.profileMap === "true";
  const [extend, setExtend] = useState(false);

  return (
    <div className={cn()}>
      <div
        className={cn(
          "rounded-lg cursor-pointer flex items-center h-8 parent:hover",
          extend && "!bg-primary " + style.svgBox,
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
        <Tooltip content={t("ProfileMap")}>
          <div
            className={cn(
              "inline-flex cursor-pointer items-center justify-center text-sm font-medium focus:outline-none focus:bg-primary fill-white disabled:pointer-events-none disabled:opacity-50 data-[state=open]:bg-transparent relative rounded-lg w-8 h-8 hover:bg-primary",
              active && "!bg-primary",
            )}
          >
            <Icons.ProfileBtn className="text-lg" />
          </div>
        </Tooltip>
      </div>
      {(extend || active) && (
        <Tooltip content={t("DrawLine")}>
          <div>
            <DrawLineBtn
              initActive={active}
              finishDraw={(coors: number[][]) => {
                setQueryParams({
                  line: coors.join(","),
                  profileMap: "true",
                });
              }}
            />
          </div>
        </Tooltip>
      )}
    </div>
  );
}

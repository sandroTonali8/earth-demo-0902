import useUrlState from "@ahooksjs/use-url-state";

import Icons from "@/components/Icons";
import Tooltip from "@/components/Tooltip";
import useT from "@/hooks/use-t";
import { cn } from "@/utils/shadcn";

export default function DigitalOutcropBtn() {
  const t = useT("map.menu");

  return (
    <Tooltip content={t("digitalOutcrop")}>
      <div
        className={cn(
          "bg-component-background border-[0.5px] border-white/20 !rounded-full cursor-pointer flex items-center h-10 px-[0.125rem] parent:hover hover:!text-primary",
        )}
        onClick={() => window.open("https://outcrop3d.deep-time.org/")}
      >
        <div
          className={cn(
            "inline-flex cursor-pointer items-center justify-center text-sm font-medium focus:outline-none focus:bg-primary fill-white disabled:pointer-events-none disabled:opacity-50 data-[state=open]:bg-transparent relative rounded-full w-9 h-9 bg-white/[0.15] group-hover:bg-primary/80",
          )}
        >
          <Icons.Geology className="text-lg" />
        </div>
        <div className="text-white flex-1 p-[11px] text-center hover:!text-primary">
          {t("digitalOutcrop")}
        </div>
      </div>
    </Tooltip>
  );
}

import { Tooltip } from "@douyinfe/semi-ui";

import DigitalOIcon from "@/components/Icons/DigitalOutcrop.png";
import useT from "@/hooks/use-t";
import { cn } from "@/utils/shadcn";

export default function DigitalOutcropBtn() {
  const t = useT("map.menu");

  return (
    <Tooltip content={t("digitalOutcrop")}>
      <div
        className={cn(
          " !rounded-full cursor-pointer flex items-center h-10 px-[0.125rem] parent:hover hover:!text-primary",
        )}
        onClick={() => window.open("https://outcrop3d.deep-time.org/")}
      >
        <div
          className={cn(
            "inline-flex cursor-pointer items-center justify-center text-sm font-medium focus:outline-none focus:bg-primary fill-white disabled:pointer-events-none disabled:opacity-50 data-[state=open]:bg-transparent relative w-9 h-9 group-hover:bg-primary/80",
          )}
        >
          <div className="w-6 h-6  rounded-full bg-white/[0.6]">
            <img src={DigitalOIcon} alt="" />
          </div>
        </div>
        <div className="text-white flex-1 p-[11px] text-center hover:!text-primary">
          {t("digitalOutcrop")}
        </div>
      </div>
    </Tooltip>
  );
}

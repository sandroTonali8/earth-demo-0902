import { useAtom } from "jotai";

import { reporterAtom } from "@/globals/reporter";
import { cn } from "@/utils/shadcn";

import style from "./index.module.scss";

import type { SubjectLiType } from ".";

interface LiProps {
  data: SubjectLiType;
  liClick: (name: SubjectLiType | null) => void;
  currentSubject: SubjectLiType | null;
  noIcon?: boolean;
}

const SubjectLi = ({
  data,
  liClick,
  currentSubject,
  noIcon = false,
}: LiProps) => {
  const [reporter] = useAtom(reporterAtom);

  const clickLi = () => {
    liClick(data.number ? data : null);
    reporter?.sendClkEvent("clk", "EarthExplorer_user_login", { data });
  };

  return (
    <div
      title={data.name}
      className={cn(
        " flex transition-all justify-between cursor-pointer items-center py-2 pl-3.5 text-white min-h-10 w-full",
        data.number === 0 && "cursor-not-allowed",
        data.number !== 0 &&
          data.name !== currentSubject?.name &&
          "hover:bg-[#384A54]",
        data.name === currentSubject?.name && "bg-primary",
      )}
      onClick={clickLi}
    >
      <div className={cn("flex items-center gap-3.5")}>
        {!noIcon &&
          data.icon({
            style: { opacity: `${data.number === 0 ? 0.4 : 1}` },
            className: "w-5 h-5",
          })}
        {}
        <div
          className={cn(
            "truncate text-sm",
            style.truncateSpan,
            data.number === 0 && "text-white/[.4]",
            noIcon ? "w-[10.625rem]" : "w-[8.5rem]",
          )}
        >
          {data.name}
        </div>
      </div>

      {/* <div
        className={cn(
          "text-xs",
          data.number === 0 ? "text-white/[.4]" : " text-white/[.6]",
        )}
      >
        {data.number}
      </div> */}
    </div>
  );
};

export default SubjectLi;

import { cn } from "@/utils/shadcn";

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
  const clickLi = () => {
    liClick(data.number ? data : null);
  };

  return (
    <div
      title={data.name}
      className={cn(
        "rounded-md  flex transition-all justify-between cursor-pointer items-center p-2 text-white h-8 w-full mb-1 bg-white/[.15] ",
        data.number === 0 && "cursor-not-allowed  bg-white/[.04]",
        data.number !== 0 &&
          data.name !== currentSubject?.name &&
          "hover:bg-primary/80",
        data.name === currentSubject?.name && "bg-primary",
      )}
      onClick={clickLi}
    >
      <div className={cn("flex items-center gap-1")}>
        {!noIcon &&
          data.icon({
            style: { opacity: `${data.number === 0 ? 0.4 : 1}` },
            className: "w-5 h-5",
          })}
        <div
          className={cn(
            "truncate w-[120px] text-sm",
            data.number === 0 && "text-white/[.4]",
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

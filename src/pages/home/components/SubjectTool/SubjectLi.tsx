import { cn } from "@/utils/shadcn";

interface LiProps {
  data: { name: string; number: number; icon: (props: any) => JSX.Element };
  liClick: (name: string | null) => void;
  currentSubject: string | null;
}

const SubjectLi = ({ data, liClick, currentSubject }: LiProps) => {
  const clickLi = () => {
    liClick(data.number ? data.name : null);
  };

  return (
    <div
      title={data.name}
      className={cn(
        "rounded-md  flex transition-all justify-between cursor-pointer items-center px-2 text-white h-8 w-full my-1 bg-white/[.15] ",
        data.number === 0 && "cursor-not-allowed  bg-white/[.04]",
        data.number !== 0 &&
          data.name !== currentSubject &&
          "hover:bg-primary/80",
        data.name === currentSubject && "bg-primary",
      )}
      onClick={clickLi}
    >
      <div className={cn("flex items-center gap-1")}>
        {data.icon({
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

      <div
        className={cn(
          "text-xs",
          data.number === 0 ? "text-white/[.4]" : " text-white/[.6]",
        )}
      >
        {data.number}
      </div>
    </div>
  );
};

export default SubjectLi;

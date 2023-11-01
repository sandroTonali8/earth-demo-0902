import { cn } from "@/utils/shadcn";

interface LiProps {
  data: { name: string; number: number; icon: (props: any) => JSX.Element };
}

const SubjectLi = ({ data }: LiProps) => {
  const clickLi = () => {
    if (!data.number) return;
    console.log(data.name);
  };

  return (
    <div
      className={cn(
        "rounded-md flex justify-between cursor-pointer items-center px-2 text-white h-8 w-full my-1 bg-white/[.15] ",
        data.number === 0 && "cursor-not-allowed  bg-white/[.04] ",
      )}
      onClick={clickLi}
    >
      <div className={cn("flex items-center gap-1")}>
        {data.icon({ style: { opacity: `${data.number === 0 ? 0.4 : 1}` } })}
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

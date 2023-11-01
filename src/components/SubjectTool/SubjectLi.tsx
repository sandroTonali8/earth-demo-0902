interface LiProps {
  data: { name: string; number: number };
}

const SubjectLi = ({ data }: LiProps) => {
  return (
    <div className="rounded-md flex justify-between cursor-pointer items-center px-2 text-white h-8 w-[197px] my-0.5 bg-white/[.15] ">
      <div className="truncate text-sm">{data.name}</div>
      <div className="text-xs text-white/[.6]">{data.number}</div>
    </div>
  );
};

export default SubjectLi;

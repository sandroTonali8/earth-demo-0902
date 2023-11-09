import { cn } from "@/utils/shadcn";

export type TitleBeforeProps = {
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
};
const TitleBefore: React.FC<TitleBeforeProps> = ({
  children,
  className = "",
  style,
}) => {
  return (
    <h2
      className={cn("mb-[8px] flex items-center font-bold text-sm", className)}
      style={style}
    >
      <div className={"w-[4px] h-[16px] mr-[5px] bg-orange-400 rounded-sm"} />
      {children}
    </h2>
  );
};

export default TitleBefore;

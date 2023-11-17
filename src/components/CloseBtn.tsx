import { cn } from "@/utils/shadcn";

import Icons from "./Icons";

export default function CloseBtn({
  className,
  onClick,
}: {
  className?: string;
  onClick?: () => void;
}) {
  return (
    <span
      className={cn(
        "text-white/70 text-sm cursor-pointer hover:text-white/90 transition-all absolute right-3 top-3",
        className,
      )}
      title="关闭"
      onClick={onClick}
    >
      <Icons.Close />
    </span>
  );
}

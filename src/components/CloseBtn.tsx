import { cn } from "@/utils/shadcn";

import Icons from "./Icons";
import useT from "@/hooks/use-t";

export default function CloseBtn({
  className,
  onClick,
}: {
  className?: string;
  onClick?: () => void;
}) {
  const t = useT("control");
  
  return (
    <span
      className={cn(
        "text-white/70 text-sm cursor-pointer hover:text-white/90 transition-all absolute right-3 top-3",
        className,
      )}
      title={t('close')}
      onClick={onClick}
    >
      <Icons.Close />
    </span>
  );
}

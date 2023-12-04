import { cn } from "@/utils/shadcn";

import type { ReactNode } from "react";

export type BigToolBtnProps = {
  icon: ReactNode;
  title: ReactNode;
  active?: boolean;
  className?: string;
  onClick?: React.MouseEventHandler<HTMLDivElement>;
} & React.DetailedHTMLProps<
  React.HTMLAttributes<HTMLDivElement>,
  HTMLDivElement
>;

export default function BigToolBtn({
  icon,
  title,
  active,
  className,
  ...props
}: BigToolBtnProps) {
  return (
    <div
      className={cn(
        "bg-component-background border-[0.5px] border-white/20 !rounded-full cursor-pointer flex items-center h-10 px-[0.125rem] parent:hover",
        className,
      )}
      {...props}
    >
      <div
        className={cn(
          "inline-flex cursor-pointer items-center justify-center text-sm font-medium focus:outline-none focus:bg-primary fill-white disabled:pointer-events-none disabled:opacity-50 data-[state=open]:bg-transparent relative rounded-full w-9 h-9 bg-white/[0.15] group-hover:bg-primary/80",
          active && "!bg-primary",
        )}
      >
        {icon}
      </div>
      <div className="text-white flex-1 p-[11px] text-center">{title}</div>
    </div>
  );
}

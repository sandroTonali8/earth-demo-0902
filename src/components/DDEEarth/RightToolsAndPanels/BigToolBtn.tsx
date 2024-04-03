import { cn } from "@/utils/shadcn";

import style from "./index.module.scss";

import type { ReactNode } from "react";

export type BigToolBtnProps = Omit<
  React.DetailedHTMLProps<React.HTMLAttributes<HTMLDivElement>, HTMLDivElement>,
  "title"
> & {
  icon: ReactNode;
  title: ReactNode;
  active?: boolean;
  hideTitle?: boolean;
};

export default function BigToolBtn({
  icon,
  title,
  active,
  className,
  hideTitle = false,
  ...props
}: BigToolBtnProps) {
  return (
    <div
      className={cn(
        "rounded-lg cursor-pointer flex items-center h-8 parent:hover",
        className,
      )}
      {...props}
    >
      <div
        className={cn(
          "inline-flex cursor-pointer items-center justify-center text-sm font-medium focus:outline-none focus:bg-primary fill-white disabled:pointer-events-none disabled:opacity-50 data-[state=open]:bg-transparent relative rounded-lg w-8 h-8 hover:!bg-primary",
          active && "!bg-primary " + style.svgBox,
        )}
      >
        {icon}
      </div>
      {hideTitle ? (
        ""
      ) : (
        <div className="text-white flex-1 p-[11px] text-center">{title}</div>
      )}
    </div>
  );
}

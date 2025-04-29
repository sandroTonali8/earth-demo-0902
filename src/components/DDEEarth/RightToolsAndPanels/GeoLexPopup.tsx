import { IconClose } from "@douyinfe/semi-icons";
import { Typography } from "@douyinfe/semi-ui";
import { Popup } from "cesium-extends";
import { useAtom } from "jotai";
import { type ReactNode, useEffect, useMemo, useRef, useState } from "react";

import { lexPositionAtom, lexPropertyAtom } from "@/globals/geolex";
import { earthAtom } from "@/globals/viewer";
import { cn } from "@/utils/shadcn";

export interface GeoLexPopupProps {
  children: ReactNode;
}

const GeoLexPopup = ({ children }: GeoLexPopupProps) => {
  const [earth] = useAtom(earthAtom);
  const [position, setPosition] = useAtom(lexPositionAtom);
  const [, setSelectedProperty] = useAtom(lexPropertyAtom);
  const PopupObj = useRef<Popup>();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (earth) {
      console.log(ref.current, earth.viewer, !earth.viewer.isDestroyed());
      if (ref.current && earth.viewer && !earth.viewer.isDestroyed()) {
        PopupObj.current = new Popup(earth.viewer, {
          position: null,
          element: ref.current,
          offset: [0, -5],
        });
      }
    }
  }, []);

  useEffect(() => {
    //console.log(position);
    if (PopupObj.current) {
      //console.log(position);
      PopupObj.current.position = position;
    }
  }, [position]);

  return (
    <div
      className={cn(
        "absolute z-10 min-w-[2rem] min-h-[2rem] p-2 break-words bg-component-background shadow rounded text-white",
        !position && "hidden",
      )}
      ref={ref}
    >
      <div className="absolute right-0 top-0">
        <Typography.Text
          className="cursor-pointer"
          icon={
            <IconClose className="text-white/80 hover:text-white transition-all" />
          }
          onClick={() => {
            setPosition(null);
            setSelectedProperty(null);
            //if (PopupObj.current) PopupObj.current.position = null;
          }}
          size="small"
        />
      </div>
      <div className="min-w-[12rem] max-w-[25rem] max-h-[20rem] p-1 overflow-auto rounded">
        {children}
      </div>
      <div className="absolute -bottom-[5px] left-1/2 -translate-x-1/2">
        <svg
          className="fill-component-background"
          width="10"
          height="5"
          viewBox="0 0 30 10"
          preserveAspectRatio="none"
        >
          <polygon points="0,0 30,0 15,10"></polygon>
        </svg>
      </div>
    </div>
  );
};

export default GeoLexPopup;

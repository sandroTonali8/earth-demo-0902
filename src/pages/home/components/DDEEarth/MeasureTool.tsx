import { PopoverArrow } from "@radix-ui/react-popover";
import {
  AreaMeasure,
  AreaSurfaceMeasure,
  DistanceMeasure,
  DistanceSurfaceMeasure,
} from "cesium-extends";
import clsx from "clsx";
import { useAtom } from "jotai";
import { useEffect, useRef, useState } from "react";

import Icons from "@/components/Icons";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { viewerAtom } from "@/globals/viewer";
import useT from "@/hooks/use-t";

import type { Measure } from "cesium-extends";
import type { ReactNode } from "react";

const MeasureTool: React.FC = () => {
  const t = useT("map.measure");
  const [viewer] = useAtom(viewerAtom);

  const [activeTool, setActiveTool] = useState<string | null>(null);
  const [visible, setVisible] = useState(false);
  const measure = useRef<Measure>();

  const disVisible = () => {
    setVisible(false);
  };

  useEffect(() => {
    if (viewer) {
      viewer.canvas.addEventListener("click", disVisible);
    }

    return () => {
      measure.current?.destroy();
      measure.current = undefined;
      setActiveTool(null);
      if (viewer && !viewer.isDestroyed()) {
        viewer.canvas.removeEventListener("click", disVisible);
      }
    };
  }, []);

  const measureOptions: {
    label: string;
    key: string;
    icon: ReactNode;
    tool: typeof Measure;
  }[] = [
    {
      label: t("distance"),
      key: "Distance",
      icon: <Icons.DistanceMeasure />,
      tool: DistanceMeasure,
    },
    {
      label: t("surfaceDistance"),
      key: "SurfaceDistance",
      icon: <Icons.SurfaceDistanceMeasure />,
      tool: DistanceSurfaceMeasure,
    },
    {
      label: t("area"),
      key: "Area",
      icon: <Icons.AreaMeasure />,
      tool: AreaMeasure,
    },
    {
      label: t("surfaceArea"),
      key: "SurfaceArea",
      icon: <Icons.SurfaceAreaMeasure />,
      tool: AreaSurfaceMeasure,
    },
  ];

  const onChangeTool = (
    name: string | null,
    Tool: typeof Measure | null = null,
  ) => {
    if (!viewer) return;

    if (measure.current) {
      measure.current.destroy();
      measure.current = undefined;
    }
    const newToolName = activeTool === name ? null : name;
    setActiveTool(newToolName);

    if (newToolName && Tool) {
      measure.current = new Tool(viewer);
      measure.current.start();
      setVisible(false);
    }
  };

  const content = (
    <div className="flex flex-col gap-1">
      {measureOptions.map((item) => (
        <div
          key={item.key}
          onClick={() => onChangeTool(item.key, item.tool)}
          title={item.label + " " + t("measure")}
          className={clsx(
            "flex gap-4 items-center bg-white/10 transition-colors cursor-pointer rounded p-1 hover:bg-primary/80",
            activeTool === item.key && "bg-primary",
          )}
        >
          <div className="text-2xl">{item.icon}</div>
          <span>{item.label}</span>
        </div>
      ))}
    </div>
  );

  return (
    <Popover open={visible} onOpenChange={setVisible}>
      <PopoverTrigger
        title={t("tools")}
        className={clsx(
          "cesium-button",
          "cesium-toolbar-button",
          visible && "bg-[#48b]",
        )}
      >
        <Icons.Measure />
      </PopoverTrigger>
      <PopoverContent
        side="left"
        className="bg-component-background text-white border-none w-auto"
      >
        {content}
        <PopoverArrow className="fill-component-background" />
      </PopoverContent>
    </Popover>
  );
};

export default MeasureTool;

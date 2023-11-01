import {
  AreaMeasure,
  AreaSurfaceMeasure,
  DistanceMeasure,
  DistanceSurfaceMeasure,
} from "cesium-extends";
import { useEffect, useRef, useState } from "react";

import useT from "@/hooks/use-t";

import Icons from "../Icons";
import { Popover } from "../ui/popover";

import type { Viewer } from "cesium";
import type { Measure } from "cesium-extends";
import type { ReactNode } from "react";

interface MeasureToolProps {
  viewer: Viewer;
}

const MeasureTool: React.FC<MeasureToolProps> = (props) => {
  const t = useT("map.measure");
  const { viewer } = props;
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
      if (!viewer.isDestroyed()) {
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
    <div className="measure-tools">
      {measureOptions.map((item) => (
        <div
          key={item.key}
          onClick={() => onChangeTool(item.key, item.tool)}
          title={item.label + " " + t("measure")}
        >
          <div className="icon">{item.icon}</div>
          <span>{item.label}</span>
        </div>
      ))}
    </div>
  );

  return (
    <Popover
      side="left"
      title={null}
      content={content}
      trigger="click"
      color="#273142d9"
      open={visible}
      onOpenChange={setVisible}
      overlayClassName="measure-pop"
    >
      <div title={t("tools")}>
        <Icons.Measure />
      </div>
    </Popover>
  );
};

export default MeasureTool;

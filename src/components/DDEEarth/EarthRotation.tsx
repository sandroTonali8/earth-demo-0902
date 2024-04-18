import useUrlState from "@ahooksjs/use-url-state";
import { useRafInterval } from "ahooks";
import { useAtom } from "jotai";
import { useEffect, useMemo, useState } from "react";

import Icons from "@/components/Icons";
import Tooltip from "@/components/Tooltip";
import { reporterAtom } from "@/globals/reporter";
import { viewerAtom } from "@/globals/viewer";
import useT from "@/hooks/use-t";
import { cn } from "@/utils/shadcn";

/** 地球旋转刷新时间 */
const refreshTime = 6;

const EarthRotation: React.FC = () => {
  const t = useT("map.menu");
  const [viewer] = useAtom(viewerAtom);
  const [delay, setDelay] = useState<number | undefined>(undefined);
  const [params, setParams] = useUrlState();
  const [reporter, setReporter] = useAtom(reporterAtom);

  const rotate = useMemo(() => {
    return params.rotate === "true";
  }, [params.rotate]);

  const clear = useRafInterval(() => {
    if (!viewer || viewer.isDestroyed()) return;
    const { camera, scene } = viewer;

    camera.rotateRight(0.03 / refreshTime);
    scene.requestRender();
  }, delay);

  const reset = () => {
    setDelay(undefined);
    clear();
  };

  useEffect(() => {
    if (!viewer) return;

    if (rotate) {
      setDelay(refreshTime);
    } else {
      reset();
    }

    return () => {
      reset();
    };
  }, [viewer, rotate]);

  return (
    <Tooltip content={rotate ? t("stopRotation") : t("rotation")}>
      <div
        className={cn(
          "cesium-toolbar-button cesium-button",
          "rotation-btn",
          rotate && "!bg-primary",
        )}
        onClick={() => {
          reporter?.sendClkEvent("search", "EarthExplorer_lowerRight_spin", {
            rotate: rotate ? undefined : "true",
          });
          setParams({
            rotate: rotate ? undefined : "true",
          });
        }}
      >
        <Icons.EarthRotate />
      </div>
    </Tooltip>
  );
};

export default EarthRotation;

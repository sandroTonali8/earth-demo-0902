import useUrlState from "@ahooksjs/use-url-state";
import { Spin } from "@douyinfe/semi-ui";
import { useAtom } from "jotai";
import { useEffect, useMemo, useRef, useState } from "react";

import { geoAgeAtom } from "@/globals/geotime";
import { viewerAtom } from "@/globals/viewer";
import useT from "@/hooks/use-t";
import {
  type GeoReconstructPrimitive,
  changePrimitiveAge,
  generatePrimitive,
} from "@/utils/geo-reconstruct";
import { cn } from "@/utils/shadcn";

import type { ReconstrucType } from "@/utils/geo-reconstruct";

export default function GeoReconstructor() {
  const t = useT("map.reconstruct");
  const [viewer] = useAtom(viewerAtom);
  const [age] = useAtom(geoAgeAtom);
  const [params] = useUrlState();
  const primitive = useRef<GeoReconstructPrimitive>();
  const [loading, setLoading] = useState(false);

  const type: ReconstrucType = useMemo(
    () => params.reconstructType ?? "Polyline",
    [params.reconstructType],
  );

  const removePrimitive = () => {
    if (primitive.current) {
      viewer?.scene.primitives.remove(primitive.current);
      primitive.current = undefined;
      viewer?.scene.requestRender();
    }
  };

  useEffect(() => {
    if (!viewer || viewer.isDestroyed()) return;

    if (primitive.current) {
      changePrimitiveAge(primitive.current, age);
      viewer.scene.requestRender();
    }
  }, [viewer, age, primitive.current]);

  useEffect(() => {
    if (!viewer || viewer.isDestroyed()) return;

    setLoading(true);
    generatePrimitive(type, age)
      .then((res) => {
        setLoading(false);
        primitive.current = res;
        viewer.scene.primitives.add(res);
        viewer.scene.requestRender();
      })
      .catch(() => {
        setLoading(false);
      });

    return () => {
      removePrimitive();
    };
  }, [viewer, type]);

  return (
    <div
      className={cn(
        "absolute flex w-full h-full z-[9999] bg-component-background items-center justify-center",
        !loading && "hidden",
      )}
    >
      <div className="text-white text-center">
        <Spin size="large"></Spin>
        <div>{t("tip")}</div>
      </div>
    </div>
  );
}

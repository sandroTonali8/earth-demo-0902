import useUrlState from "@ahooksjs/use-url-state";
import { Spin } from "@douyinfe/semi-ui";
import { useAtom } from "jotai";
import { useEffect, useMemo, useRef, useState } from "react";

import { geoAgeAtom } from "@/globals/geotime";
import { viewerAtom } from "@/globals/viewer";
import useT from "@/hooks/use-t";
import { GplatesPrimitive } from "@/utils/geo-reconstruct/GplatesPrimitive";
import { cn } from "@/utils/shadcn";

import type { ReconstrucType } from "@/utils/geo-reconstruct/GplatesPrimitive";

export default function GeoReconstructor() {
  const t = useT("map.reconstruct");
  const [viewer] = useAtom(viewerAtom);
  const [age] = useAtom(geoAgeAtom);
  const [params] = useUrlState();
  const primitive = useRef<GplatesPrimitive>();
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
      primitive.current.updateAge(age);
    }
  }, [viewer, age, primitive.current]);

  useEffect(() => {
    if (!viewer || viewer.isDestroyed()) return;

    setLoading(true);

    if (!primitive.current) {
      primitive.current = new GplatesPrimitive(viewer, {
        files: {
          polygon: "./geo/PresentDay_StaticPlatePolygons_Matthews++.json",
          rots: [
            "./geo/Global_EB_250-0Ma_GK07_Matthews++.rot",
            "./geo/Global_EB_410-250Ma_GK07_Matthews++.rot",
          ],
        },
        age: age,
        type: type,
      });
    }

    if (!primitive.current.ready) {
      primitive.current
        .init()
        .then((res) => {
          setLoading(false);
          viewer.scene.primitives.add(res);
          viewer.scene.requestRender();
        })
        .catch(() => {
          setLoading(false);
        });
    }

    return () => {
      removePrimitive();
    };
  }, [viewer]);

  useEffect(() => {
    if (primitive.current) {
      setLoading(true);
      primitive.current.updateType(type);
      setLoading(false);
    }
  }, [type]);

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

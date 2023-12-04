import useUrlState from "@ahooksjs/use-url-state";
import { Spin, Toast } from "@douyinfe/semi-ui";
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
    () => params.reconstructType ?? "Polygon",
    [params.reconstructType],
  );

  const Model = params.reconstructModel;

  const Settings: Record<
    string,
    {
      polygon: string;
      rots: string[];
    }
  > = {
    "Matthews++": {
      polygon:
        "./geo/Matthews++/PresentDay_StaticPlatePolygons_Matthews++.json",
      rots: [
        "./geo/Matthews++/Global_EB_250-0Ma_GK07_Matthews++.rot",
        "./geo/Matthews++/Global_EB_410-250Ma_GK07_Matthews++.rot",
      ],
    },
    Scotese: {
      polygon: "./geo/Scotese/PALEO_PLATE_POLYGON.json",
      rots: ["./geo/Scotese/PALEOMAP_PlateModel.rot"],
    },
  };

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

    primitive.current = new GplatesPrimitive(viewer, {
      files: Settings[Model] ?? Settings["Matthews++"],
      type: type,
      age,
    });

    primitive.current
      .init()
      .then((res) => {
        setLoading(false);
        viewer.scene.primitives.add(res);
        viewer.scene.requestRender();
      })
      .catch((e) => {
        Toast.error(e.message);
        console.error(e);
        setLoading(false);
      });

    return () => {
      removePrimitive();
    };
  }, [viewer, Model]);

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

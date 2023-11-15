import useUrlState from "@ahooksjs/use-url-state";
import { Popup } from "cesium-extends";
import { uniqueId } from "lodash";
import { useEffect, useMemo, useRef, useState } from "react";

import styles from "./index.module.scss";

import type { Subscriber } from "@/utils/EarthPlugins/recommend-plugins";
import type { Earth } from "@/utils/dde-earth";
import type { Viewer } from "cesium";
import type { MoveResult } from "../EntityPickQuery";

export default function SelectionIndicator({
  viewer,
  earth,
}: {
  viewer: Viewer;
  earth?: Earth;
}) {
  const PopupObj = useRef<Popup>();
  const Id = useRef(uniqueId());
  const [animation, setAnimation] = useState(false);
  const [queryParams, setQueryParams] = useUrlState();
  const pos = useMemo(
    () =>
      queryParams.lon && queryParams.lat
        ? [+queryParams.lon, +queryParams.lat]
        : undefined,
    [queryParams.lon, queryParams.lat],
  );

  useEffect(() => {
    if (!viewer || viewer.isDestroyed()) {
      return;
    }
    const element = document.getElementById(Id.current);

    if (element) {
      PopupObj.current = new Popup(viewer, {
        position: null,
        element,
        offset: [0, 25],
      });
    }

    const func = (move: Subscriber.EventArgs, result: MoveResult) => {
      if (result) return;
      const { lonLat } = move;
      if (lonLat) {
        setQueryParams({
          lon: +lonLat[0].toFixed(6),
          lat: +lonLat[1].toFixed(6),
        });
      } else {
        setQueryParams({
          lon: undefined,
          lat: undefined,
        });
      }
    };

    earth?.on("LEFT_CLICK", func);

    return () => {
      PopupObj.current?.destroy();
      PopupObj.current = undefined;
      earth?.off("LEFT_CLICK", func);
    };
  }, [viewer]);

  useEffect(() => {
    if (PopupObj.current) PopupObj.current.position = pos;
    setAnimation(true);
    setTimeout(() => {
      setAnimation(false);
    }, 800);
  }, [pos]);

  return (
    <div
      className={`${styles["selection-indicator"]} ${
        animation ? styles.animation : ""
      }`}
      id={Id.current}
    >
      <svg
        viewBox="0 0 1024 1024"
        version="1.1"
        xmlns="http://www.w3.org/2000/svg"
        p-id="44036"
        width="50"
        height="50"
        fill="white"
        opacity="0.8"
      >
        <path
          d="M512 956.416c-244.650667 0-443.733333-199.082667-443.733333-443.733333s199.082667-443.733333 443.733333-443.733334 443.733333 199.082667 443.733333 443.733334-199.082667 443.733333-443.733333 443.733333z m0-853.333333c-225.877333 0-409.6 183.722667-409.6 409.6s183.722667 409.6 409.6 409.6 409.6-183.722667 409.6-409.6-183.722667-409.6-409.6-409.6z"
          p-id="44037"
        ></path>
        <path
          d="M512 272.042667c-9.386667 0-17.066667-7.68-17.066667-17.066667v-221.866667c0-9.386667 7.68-17.066667 17.066667-17.066666s17.066667 7.68 17.066667 17.066666v221.866667a17.066667 17.066667 0 0 1-17.066667 17.066667zM512 1007.957333c-9.386667 0-17.066667-7.68-17.066667-17.066666v-221.866667c0-9.386667 7.68-17.066667 17.066667-17.066667s17.066667 7.68 17.066667 17.066667v221.866667c0 9.386667-7.68 17.066667-17.066667 17.066666zM751.957333 512c0-9.386667 7.68-17.066667 17.066667-17.066667h221.866667c9.386667 0 17.066667 7.68 17.066666 17.066667s-7.68 17.066667-17.066666 17.066667h-221.866667a17.066667 17.066667 0 0 1-17.066667-17.066667zM16.042667 512c0-9.386667 7.68-17.066667 17.066666-17.066667h221.866667c9.386667 0 17.066667 7.68 17.066667 17.066667s-7.68 17.066667-17.066667 17.066667h-221.866667c-9.386667 0-17.066667-7.68-17.066666-17.066667z"
          p-id="44038"
        ></path>
        <path
          d="M512 512.682667m-42.666667 0a42.666667 42.666667 0 1 0 85.333334 0 42.666667 42.666667 0 1 0-85.333334 0Z"
          p-id="44039"
        ></path>
      </svg>
    </div>
  );
}

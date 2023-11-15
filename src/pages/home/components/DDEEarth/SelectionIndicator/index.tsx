import useUrlState from "@ahooksjs/use-url-state";
import { Popup } from "cesium-extends";
import { useAtom } from "jotai";
import { useEffect, useMemo, useRef, useState } from "react";

import { earth } from "@/globals/earth";
import { viewerAtom } from "@/globals/viewer";

import styles from "./index.module.scss";

import type { Subscriber } from "@/utils/EarthPlugins/recommend-plugins";

export default function SelectionIndicator() {
  const PopupObj = useRef<Popup>();
  const [animation, setAnimation] = useState(false);
  const [viewer] = useAtom(viewerAtom);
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
    const element = document.getElementById("selection-indicator");

    if (element) {
      PopupObj.current = new Popup(viewer, {
        position: null,
        element,
        offset: [0, 25],
      });
    }

    const func = (move: Subscriber.EventArgs) => {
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
      id="selection-indicator"
    >
      <img
        src="data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+Cjxzdmcgd2lkdGg9IjE3NnB4IiBoZWlnaHQ9IjE3NnB4IiB2aWV3Qm94PSIwIDAgMTc2IDE3NiIgdmVyc2lvbj0iMS4xIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHhtbG5zOnhsaW5rPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5L3hsaW5rIiB4bWxuczpza2V0Y2g9Imh0dHA6Ly93d3cuYm9oZW1pYW5jb2RpbmcuY29tL3NrZXRjaC9ucyI+CiAgICA8IS0tIEdlbmVyYXRvcjogU2tldGNoIDMuMS4xICg4NzYxKSAtIGh0dHA6Ly93d3cuYm9oZW1pYW5jb2RpbmcuY29tL3NrZXRjaCAtLT4KICAgIDx0aXRsZT5Mb2NhdGlvblRhcmdldCArIFBhdGg8L3RpdGxlPgogICAgPGRlc2M+Q3JlYXRlZCB3aXRoIFNrZXRjaC48L2Rlc2M+CiAgICA8ZGVmcz4KICAgICAgICA8ZmlsdGVyIHg9Ii01MCUiIHk9Ii01MCUiIHdpZHRoPSIyMDAlIiBoZWlnaHQ9IjIwMCUiIGZpbHRlclVuaXRzPSJvYmplY3RCb3VuZGluZ0JveCIgaWQ9ImZpbHRlci0xIj4KICAgICAgICAgICAgPGZlT2Zmc2V0IGR4PSIwIiBkeT0iMCIgaW49IlNvdXJjZUFscGhhIiByZXN1bHQ9InNoYWRvd09mZnNldE91dGVyMSI+PC9mZU9mZnNldD4KICAgICAgICAgICAgPGZlR2F1c3NpYW5CbHVyIHN0ZERldmlhdGlvbj0iMiIgaW49InNoYWRvd09mZnNldE91dGVyMSIgcmVzdWx0PSJzaGFkb3dCbHVyT3V0ZXIxIj48L2ZlR2F1c3NpYW5CbHVyPgogICAgICAgICAgICA8ZmVDb2xvck1hdHJpeCB2YWx1ZXM9IjAgMCAwIDAgMCAgIDAgMCAwIDAgMCAgIDAgMCAwIDAgMCAgMCAwIDAgMC41MjY0NDY0NDUgMCIgaW49InNoYWRvd0JsdXJPdXRlcjEiIHR5cGU9Im1hdHJpeCIgcmVzdWx0PSJzaGFkb3dNYXRyaXhPdXRlcjEiPjwvZmVDb2xvck1hdHJpeD4KICAgICAgICAgICAgPGZlTWVyZ2U+CiAgICAgICAgICAgICAgICA8ZmVNZXJnZU5vZGUgaW49InNoYWRvd01hdHJpeE91dGVyMSI+PC9mZU1lcmdlTm9kZT4KICAgICAgICAgICAgICAgIDxmZU1lcmdlTm9kZSBpbj0iU291cmNlR3JhcGhpYyI+PC9mZU1lcmdlTm9kZT4KICAgICAgICAgICAgPC9mZU1lcmdlPgogICAgICAgIDwvZmlsdGVyPgogICAgICAgIDxmaWx0ZXIgeD0iLTUwJSIgeT0iLTUwJSIgd2lkdGg9IjIwMCUiIGhlaWdodD0iMjAwJSIgZmlsdGVyVW5pdHM9Im9iamVjdEJvdW5kaW5nQm94IiBpZD0iZmlsdGVyLTIiPgogICAgICAgICAgICA8ZmVPZmZzZXQgZHg9IjAiIGR5PSIwIiBpbj0iU291cmNlQWxwaGEiIHJlc3VsdD0ic2hhZG93T2Zmc2V0T3V0ZXIxIj48L2ZlT2Zmc2V0PgogICAgICAgICAgICA8ZmVHYXVzc2lhbkJsdXIgc3RkRGV2aWF0aW9uPSIyIiBpbj0ic2hhZG93T2Zmc2V0T3V0ZXIxIiByZXN1bHQ9InNoYWRvd0JsdXJPdXRlcjEiPjwvZmVHYXVzc2lhbkJsdXI+CiAgICAgICAgICAgIDxmZUNvbG9yTWF0cml4IHZhbHVlcz0iMCAwIDAgMCAwICAgMCAwIDAgMCAwICAgMCAwIDAgMCAwICAwIDAgMCAwLjUyNjQ0NjQ0NSAwIiBpbj0ic2hhZG93Qmx1ck91dGVyMSIgdHlwZT0ibWF0cml4IiByZXN1bHQ9InNoYWRvd01hdHJpeE91dGVyMSI+PC9mZUNvbG9yTWF0cml4PgogICAgICAgICAgICA8ZmVNZXJnZT4KICAgICAgICAgICAgICAgIDxmZU1lcmdlTm9kZSBpbj0ic2hhZG93TWF0cml4T3V0ZXIxIj48L2ZlTWVyZ2VOb2RlPgogICAgICAgICAgICAgICAgPGZlTWVyZ2VOb2RlIGluPSJTb3VyY2VHcmFwaGljIj48L2ZlTWVyZ2VOb2RlPgogICAgICAgICAgICA8L2ZlTWVyZ2U+CiAgICAgICAgPC9maWx0ZXI+CiAgICA8L2RlZnM+CiAgICA8ZyBpZD0iUGFnZS0xIiBzdHJva2U9Im5vbmUiIHN0cm9rZS13aWR0aD0iMSIgZmlsbD0ibm9uZSIgZmlsbC1ydWxlPSJldmVub2RkIj4KICAgICAgICA8ZyBpZD0iQXJ0Ym9hcmQtMSIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTY5MS4wMDAwMDAsIC00OTguMDAwMDAwKSIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2U9IiNGRkZGRkYiPgogICAgICAgICAgICA8ZyBpZD0iTG9jYXRpb25UYXJnZXQtKy1QYXRoIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSg2OTkuMDAwMDAwLCA1MDYuMDAwMDAwKSI+CiAgICAgICAgICAgICAgICA8cGF0aCBkPSJNODAsMTQ0IEMxMTUuMzQ2MjI0LDE0NCAxNDQsMTE1LjM0NjIyNCAxNDQsODAgQzE0NCw0NC42NTM3NzYgMTE1LjM0NjIyNCwxNiA4MCwxNiBDNDQuNjUzNzc2LDE2IDE2LDQ0LjY1Mzc3NiAxNiw4MCBDMTYsMTE1LjM0NjIyNCA0NC42NTM3NzYsMTQ0IDgwLDE0NCBaIE0xNjAsODAgTDE0NCw4MCBNMTYsODAgTDAsODAgTTc5LjYsLTAuNCBMNzkuNiwxNS42IE03OC44LDE0NCBMNzguOCwxNjAiIGlkPSJMb2NhdGlvblRhcmdldCIgc3Ryb2tlLXdpZHRoPSI3IiBmaWx0ZXI9InVybCgjZmlsdGVyLTEpIj48L3BhdGg+CiAgICAgICAgICAgICAgICA8Y2lyY2xlIGlkPSJQYXRoIiBzdHJva2Utd2lkdGg9IjIiIG9wYWNpdHk9IjAuMjUyMjE1NDg1IiBmaWx0ZXI9InVybCgjZmlsdGVyLTIpIiBjeD0iODAiIGN5PSI4MCIgcj0iNiI+PC9jaXJjbGU+CiAgICAgICAgICAgIDwvZz4KICAgICAgICA8L2c+CiAgICA8L2c+Cjwvc3ZnPg=="
        alt=""
        width="50px"
        height="50px"
      />
    </div>
  );
}

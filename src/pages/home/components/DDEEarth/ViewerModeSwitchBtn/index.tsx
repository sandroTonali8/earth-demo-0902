import { SceneModePicker } from "cesium";
import { useEffect } from "react";

import "./index.scss";

import { generateUUID } from "dde-earth";
import { useAtom } from "jotai";

import { viewerAtom } from "@/globals/viewer";

type ViewerModeSwitchBtnProps = {
  style?: React.CSSProperties;
};
let sceneModePicker: SceneModePicker;
const ViewerModeSwitchBtn = (props: ViewerModeSwitchBtnProps) => {
  const [viewer] = useAtom(viewerAtom);
  const { style: userStyle } = props;
  const PickerId = "sceneModePickerContainer" + generateUUID();

  useEffect(() => {
    if (!viewer || viewer.isDestroyed()) return;

    sceneModePicker = new SceneModePicker(PickerId, viewer.scene, 0);
    return () => {
      sceneModePicker.destroy();
    };
  }, []);

  return <div className="modeSwitchBtn" id={PickerId} style={userStyle} />;
};

export default ViewerModeSwitchBtn;

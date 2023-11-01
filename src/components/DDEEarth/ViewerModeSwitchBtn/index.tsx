import { SceneModePicker } from "cesium";
import { useEffect } from "react";

import "./index.scss";

import { generateUUID } from "dde-earth";

import type { Viewer } from "cesium";

type ViewerModeSwitchBtnProps = {
  viewer: Viewer;
  style?: React.CSSProperties;
};
let sceneModePicker: SceneModePicker;
const ViewerModeSwitchBtn = (props: ViewerModeSwitchBtnProps) => {
  const { viewer, style: userStyle } = props;
  const PickerId = "sceneModePickerContainer" + generateUUID();

  useEffect(() => {
    sceneModePicker = new SceneModePicker(PickerId, viewer.scene, 0);
    return () => {
      sceneModePicker.destroy();
    };
  }, []);

  return <div className="modeSwitchBtn" id={PickerId} style={userStyle} />;
};

export default ViewerModeSwitchBtn;

import { SceneModePicker } from "cesium";
import { useEffect } from "react";

import type { Viewer } from "cesium";

import "./index.scss";

import { useAtom } from "jotai";

import { reporterAtom } from "@/globals/reporter";
import { doubleViewerAtom, viewerAtom } from "@/globals/viewer";
import { generateUUID } from "@/utils/dde-earth";

type ViewerModeSwitchBtnProps = {
  style?: React.CSSProperties;
};
let sceneModePicker: SceneModePicker;
const ViewerModeSwitchBtn = (props: ViewerModeSwitchBtnProps) => {
  const [viewer] = useAtom(viewerAtom);
  const [doubleViewer] = useAtom(doubleViewerAtom);
  const [reporter, setReporter] = useAtom(reporterAtom);

  const { style: userStyle } = props;
  const PickerId = "sceneModePickerContainer" + generateUUID();

  // 切换显示模式
  function switchDisplayMode(viewer: Viewer, val: 1 | 2 | 3) {
    reporter?.sendClkEvent("search", "EarthExplorer_lowerRight_viewmode", {
      mode: val,
    });
    switch (val) {
      case 2:
        viewer.scene.morphTo2D(0);
        break;
      case 3:
        viewer.scene.morphTo3D(0);
        break;
      case 1:
        viewer.scene.morphToColumbusView(0); // 哥伦布视图
        break;
      default:
        viewer.scene.morphTo3D(0);
        break;
    }
  }

  useEffect(() => {
    if (!viewer || viewer.isDestroyed() || !doubleViewer) return;

    sceneModePicker = new SceneModePicker(PickerId, viewer.scene, 0);

    sceneModePicker.viewModel.morphTo2D.beforeExecute.addEventListener(() => {
      switchDisplayMode(doubleViewer, 2);
    });
    sceneModePicker.viewModel.morphTo3D.beforeExecute.addEventListener(() => {
      switchDisplayMode(doubleViewer, 3);
    });
    sceneModePicker.viewModel.morphToColumbusView.beforeExecute.addEventListener(
      () => {
        switchDisplayMode(doubleViewer, 1);
      },
    );
    return () => {
      sceneModePicker.destroy();
    };
  }, [viewer, doubleViewer]);

  return <div className="modeSwitchBtn" id={PickerId} style={userStyle} />;
};

export default ViewerModeSwitchBtn;

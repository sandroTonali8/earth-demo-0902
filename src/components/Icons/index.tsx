import Icon from "@douyinfe/semi-icons";

import Analysis from "./Analysis.svg?react";
import App from "./App.svg?react";
import AreaMeasure from "./AreaMeasure.svg?react";
import Close from "./Close.svg?react";
import DistanceMeasure from "./DistanceMeasure.svg?react";
import Drag from "./Drag.svg?react";
import Earth from "./Earth.svg?react";
import Layer from "./Layer.svg?react";
import LayerSplit from "./LayerSplit.svg?react";
import Line from "./Line.svg?react";
import LineChart from "./LineChart.svg?react";
import Measure from "./Measure.svg?react";
import Search from "./Search.svg?react";
import Set from "./Set.svg?react";
import SubjectIcon2 from "./SubjectIcon2.svg?react";
import SubjectIcon3 from "./SubjectIcon3.svg?react";
import SubjectIcon4 from "./SubjectIcon4.svg?react";
import SubjectIcon1 from "./SubjectIcon.svg?react";
import SurfaceAreaMeasure from "./SurfaceAreaMeasure.svg?react";
import SurfaceDistanceMeasure from "./SurfaceDistanceMeasure.svg?react";
import Swap from "./Swap.svg?react";
import Tool from "./Tool.svg?react";
import User from "./User.svg?react";
import AddBtn from "./addbtn.svg?react";
import BallIcon from "./ballIcon.svg?react";
import DrawBtn from "./drawbtn.svg?react";
import Expand from "./expand.svg?react";
import Geo from "./geo.svg?react";
import IconMode from "./iconMode.svg?react";
import ListModeIcon from "./listMode.svg?react";
import Logo from "./logo.svg?react";

import type { ReactNode } from "react";

export type SvgType = Omit<Parameters<typeof Icon>[0], "svg">;
export function Svg2Icon(svg: ReactNode): React.FC<SvgType> {
  return (props: SvgType) => <Icon svg={svg} {...props} />;
}

export default {
  Geo,
  Logo,
  IconMode,
  BallIcon,
  DrawBtn,
  AddBtn,
  Expand,
  ListModeIcon,
  AreaMeasure,
  DistanceMeasure,
  SubjectIcon1,
  SubjectIcon2,
  SubjectIcon3,
  SubjectIcon4,
  Measure,
  SurfaceAreaMeasure,
  SurfaceDistanceMeasure,
  Line,
  Search,
  Earth,
  Set,
  User,
  App,
  Analysis,
  Layer,
  LayerSplit,
  LineChart,
  Tool,
  Drag,
  Swap,
  Close,
};

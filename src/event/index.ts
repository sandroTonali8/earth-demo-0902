import { EventEmitter } from "@/event/event-emitter";

export const eventEmitter = new EventEmitter();

export type IEventType =
  | "refresh_lang"
  | "open_legend"
  | "close_legend"
  | "open_layerManage"
  | "open_doubleLayerManage"
  | "open_RightPanel"
  | "close_RightPanel"
  | "change_Time"
  | "refresh_projectList";

export type CheckReadyEvents = "check_form";

/** 刷新当前的语言 */
export const triggerRefreshLang = () => {
  eventEmitter.emit("refresh_lang");
};

/** 打开图例 */
export const openLegend = () => {
  eventEmitter.emit("open_legend");
};

/** 关闭图例 */
export const closeLegend = () => {
  eventEmitter.emit("close_legend");
};

/** 打开图层管理面板 */
export const openLayerManage = () => {
  eventEmitter.emit("open_layerManage");
};

/** 打开双球图层管理面板 */
export const openDoubleLayerManage = () => {
  eventEmitter.emit("open_doubleLayerManage");
};

/** 打开屏幕右侧Panel */
export const openRightPanel = () => {
  eventEmitter.emit("open_RightPanel");
};

/** 关闭屏幕右侧Panel */
export const closeRightPanel = () => {
  eventEmitter.emit("close_RightPanel");
};

/** 学科添加至layer时获取时间数据 */
export const changeTime = (res: object) => {
  eventEmitter.emit("change_Time", res);
};

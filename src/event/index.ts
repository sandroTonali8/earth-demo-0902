import { EventEmitter } from "@/event/event-emitter";

export const eventEmitter = new EventEmitter();

export type IEventType = "refresh_lang" | "open_legend" | "close_legend";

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

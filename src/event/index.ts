import { EventEmitter } from "@/event/event-emitter";

export const eventEmitter = new EventEmitter();

export type IEventType = "refresh_lang";

export type CheckReadyEvents = "check_form";

/** 刷新当前的语言 */
export const triggerRefreshLang = () => {
  eventEmitter.emit("refresh_lang");
};

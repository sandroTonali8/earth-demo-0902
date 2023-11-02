declare type IntlMessages = typeof import("@/locales/messages/en-US.json");

declare type IntlConfig<Messages = IntlMessages> = {
  /** All messages that will be available. */
  messages?: Messages;
};

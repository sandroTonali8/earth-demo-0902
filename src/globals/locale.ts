import { atom } from "jotai";

import { eventEmitter } from "@/event";
import { defaultLocale, getMessages } from "@/locales";

import type { Locales } from "@/locales";

export const language = atom(defaultLocale);
export const messages = atom(await getMessages(defaultLocale));

export const localeAtom = atom(
  (get) => get(language),
  async (_get, set, lang: Locales) => {
    set(language, lang);
    localStorage.setItem("locale", lang);
    const newMessages = await getMessages(lang);
    set(messages, newMessages);
  },
);
localeAtom.onMount = (setAtom) => {
  eventEmitter.on("refresh_lang", setAtom);
  return () => {
    eventEmitter.off("refresh_lang");
  };
};

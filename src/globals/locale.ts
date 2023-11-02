import { atom } from "jotai";

import { defaultLocale, getMessages } from "@/locales";

import type { Locales } from "@/locales";

export const language = atom(defaultLocale);
export const messages = atom(async (get) => {
  const locale = get(language);
  return await getMessages(locale);
});

export const localeAtom = atom(
  (get) => get(language),
  async (_get, set, lang: Locales) => {
    set(language, lang);
    localStorage.setItem("locale", lang);
  },
);

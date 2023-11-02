import { eventEmitter } from "@/event";

export type Locales = "zh-CN" | "en-US";

export const defaultLocale: Locales = "en-US";

export const allLocales: string[] = ["zh-CN", "en-US"];

export async function getMessages(locale: Locales): Promise<IntlMessages> {
  return import(`./messages/${locale}.json`);
}

export function getLocale(): Locales {
  const locale = localStorage.getItem("locale") as Locales;
  return locale ?? defaultLocale;
}

export function setLocale(lang: Locales) {
  localStorage.setItem("locale", lang);
  eventEmitter.emit("refresh_lang", lang);
}

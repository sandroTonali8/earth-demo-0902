import { LocaleProvider as SemiLocaleProvider } from "@douyinfe/semi-ui";
import { useAtom } from "jotai";
import { type PropsWithChildren, useEffect } from "react";

import { eventEmitter } from "@/event";
import { localeAtom, messages } from "@/globals/locale";
import IntlProvider from "@/hooks/useIntl/IntlProvider";

import type { Locales } from "@/locales";

export default function LocaleProvider({ children }: PropsWithChildren) {
  const [msg] = useAtom(messages);
  const [, setLocale] = useAtom(localeAtom);

  useEffect(() => {
    eventEmitter.on("refresh_lang", (lang: Locales) => {
      setLocale(lang);
    });
    return () => {
      eventEmitter.off("refresh_lang");
    };
  }, []);

  return (
    <IntlProvider messages={msg.app}>
      <SemiLocaleProvider locale={msg.semi}>{children}</SemiLocaleProvider>
    </IntlProvider>
  );
}

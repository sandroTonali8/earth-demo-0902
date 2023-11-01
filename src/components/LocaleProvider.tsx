import { useAtom } from "jotai";
import { type PropsWithChildren } from "react";

import { messages } from "@/globals/locale";
import IntlProvider from "@/hooks/useIntl/IntlProvider";

export default function LocaleProvider({ children }: PropsWithChildren) {
  const [msg] = useAtom(messages);

  return <IntlProvider messages={msg}>{children}</IntlProvider>;
}

import { getLocale, getMessages } from "@/locales";

import { translateFunc } from "./useIntl/translateFunc";
import useIntlContext from "./useIntl/useIntlContext";

import type { IntlMessages } from "./useIntl";

export type NestedKeyOf<ObjectType> = ObjectType extends object
  ? {
      [Key in keyof ObjectType]:
        | `${Key & string}`
        | `${Key & string}.${NestedKeyOf<ObjectType[Key]>}`;
    }[keyof ObjectType]
  : never;

export type NestedValueOf<
  ObjectType,
  Property extends string,
> = Property extends `${infer Key}.${infer Rest}`
  ? Key extends keyof ObjectType
    ? NestedValueOf<ObjectType[Key], Rest>
    : never
  : Property extends keyof ObjectType
    ? ObjectType[Property]
    : never;

export type NamespaceKeys<ObjectType, Keys extends string> = {
  [Property in Keys]: NestedValueOf<ObjectType, Property> extends string
    ? never
    : Property;
}[Keys];

export type MessageKeys<ObjectType, Keys extends string> = {
  [Property in Keys]: NestedValueOf<ObjectType, Property> extends string
    ? Property
    : never;
}[Keys];

export default function useT<
  NestedKey extends NamespaceKeys<
    IntlMessages,
    NestedKeyOf<IntlMessages>
  > = never,
>(namespace?: NestedKey) {
  const context = useIntlContext();
  const { messages } = context;

  return (
    id: MessageKeys<
      NestedValueOf<
        {
          "!": IntlMessages;
        },
        [NestedKey] extends [never] ? "!" : `!.${NestedKey}`
      >,
      NestedKeyOf<
        NestedValueOf<
          {
            "!": IntlMessages;
          },
          [NestedKey] extends [never] ? "!" : `!.${NestedKey}`
        >
      >
    >,
    values?: Record<string, any>,
  ) =>
    translateFunc(
      messages,
      namespace ? `${namespace}.${String(id)}` : id,
      values,
    );
}

export async function getT<
  Intl = IntlMessages,
  NestedKey extends NamespaceKeys<Intl, NestedKeyOf<Intl>> = never,
>(namespace?: NestedKey) {
  const locale = getLocale();
  const messages = await getMessages(locale);

  return (
    id: MessageKeys<
      NestedValueOf<
        {
          "!": Intl;
        },
        [NestedKey] extends [never] ? "!" : `!.${NestedKey}`
      >,
      NestedKeyOf<
        NestedValueOf<
          {
            "!": Intl;
          },
          [NestedKey] extends [never] ? "!" : `!.${NestedKey}`
        >
      >
    >,
    values?: Record<string, any>,
  ) =>
    translateFunc(
      messages,
      namespace ? `${namespace}.${String(id)}` : id,
      values,
    );
}

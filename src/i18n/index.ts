// src/i18n/index.ts
import en from "./en";

const dictionaries = { en };

export function useTranslations(locale: string | undefined) {
  // 如果 locale 未定义（或找不到），默认回退到英文 (en)
  return dictionaries[(locale as keyof typeof dictionaries) || "en"] ?? en;
}
import { en } from "./en";
import { pt } from "./pt";
import type { Locale, PageContent } from "./types";

export type { Locale, PageContent, WorkNote } from "./types";

export const content: Record<Locale, PageContent> = { en, pt };

export function isLocale(value: string): value is Locale {
  return Object.hasOwn(content, value);
}

import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { App } from "./App";
import { content, isLocale } from "./content";

export function render(locale: string): string {
  if (!isLocale(locale)) {
    throw new Error(`No content for locale "${locale}"`);
  }
  return renderToStaticMarkup(createElement(App, { content: content[locale] }));
}

import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { App } from "./App";
import { content, isLocale } from "./content";

/**
 * Renders the page in one language to static HTML. The prerender plugin in
 * vite.config.ts calls this for each HTML file; no React code reaches the browser.
 */
export function render(locale: string): string {
  if (!isLocale(locale)) {
    throw new Error(`No content for locale "${locale}"`);
  }
  return renderToStaticMarkup(createElement(App, { content: content[locale] }));
}

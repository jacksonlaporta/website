import { resolve } from "node:path";
import { defineConfig, normalizePath, runnerImport, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

const root = import.meta.dirname;

/**
 * Replaces `<!-- page:LOCALE -->` in each HTML file with the page rendered by
 * src/render.ts, so the site ships as static HTML and CSS with no JavaScript.
 */
function prerender(): Plugin {
  const outlet = /<!--\s*page:(\w+)\s*-->/;
  const sourceDir = normalizePath(resolve(root, "src")) + "/";

  return {
    name: "prerender",
    transformIndexHtml: {
      // Before Vite processes the HTML, so the image URLs in the page get built too.
      order: "pre",
      async handler(html) {
        const locale = outlet.exec(html)?.[1];
        if (!locale) return html;
        const { module } = await runnerImport<{ render: (locale: string) => string }>(
          resolve(root, "src/render.ts"),
          { root, plugins: [react()] },
        );
        const page = module.render(locale);
        return html.replace(outlet, () => page);
      },
    },
    // The page's modules never reach the browser, so reload it when one changes.
    hotUpdate({ file }) {
      if (this.environment.name === "client" && file.startsWith(sourceDir) && /\.tsx?$/.test(file)) {
        this.environment.hot.send({ type: "full-reload" });
        return [];
      }
    },
  };
}

export default defineConfig({
  base: "./",
  plugins: [prerender(), react(), tailwindcss()],
  build: {
    rolldownOptions: {
      input: {
        en: resolve(root, "index.html"),
        pt: resolve(root, "pt/index.html"),
      },
    },
  },
});

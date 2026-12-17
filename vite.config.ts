import { resolve } from "node:path";
import { defineConfig, normalizePath, runnerImport, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

const root = import.meta.dirname;

function prerender(): Plugin {
  const outlet = /<!--\s*page:(\w+)\s*-->/;
  const sourceDir = normalizePath(resolve(root, "src")) + "/";

  return {
    name: "prerender",
    transformIndexHtml: {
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
    modulePreload: { polyfill: false },
    rolldownOptions: {
      input: {
        en: resolve(root, "index.html"),
        pt: resolve(root, "pt/index.html"),
      },
    },
  },
});

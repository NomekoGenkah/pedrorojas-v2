import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://pedrorojas.cl",
  trailingSlash: "ignore",
  build: { format: "directory" },
  i18n: {
    locales: ["es", "en"],
    defaultLocale: "es",
    routing: { prefixDefaultLocale: false },
  },
});

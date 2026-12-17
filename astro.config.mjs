import { defineConfig } from "astro/config";

// Le dépôt s'appelle <compte>.github.io : le site est servi à la racine, sans `base`.
export default defineConfig({
  site: "https://jeanpul.github.io",
});

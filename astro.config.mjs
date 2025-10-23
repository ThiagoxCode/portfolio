import { defineConfig } from "astro/config";
import UnoCSS from "@unocss/astro";
import icon from "astro-icon";

// https://astro.build/config
export default defineConfig({
  integrations: [
    UnoCSS({ injectReset: true }),
    icon(),
  ],
  output: "static",
  image: {
    service: {
      entrypoint: "astro/assets/services/noop"
    }
  },
});

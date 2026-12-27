import { defineConfig } from "astro/config";

export default defineConfig({
    site: "https://marcelbraghini.github.io",
    output: "static",
    redirects: {
        "/contato": "/#contato",
    },
});

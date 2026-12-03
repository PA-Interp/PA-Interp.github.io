import { defineConfig } from "astro/config";
import { existsSync } from "node:fs";
import { readdir, readFile, writeFile } from "node:fs/promises";

const repositoryName = process.env.GITHUB_REPOSITORY?.split("/")[1];
const isUserOrOrganizationSite = repositoryName?.endsWith(".github.io");
const defaultBase = process.env.GITHUB_ACTIONS && repositoryName && !isUserOrOrganizationSite ? `/${repositoryName}` : "/";
const base = process.env.BASE_PATH ?? defaultBase;
const site =
  process.env.SITE_URL ??
  (process.env.GITHUB_REPOSITORY_OWNER
    ? `https://${process.env.GITHUB_REPOSITORY_OWNER.toLowerCase()}.github.io`
    : "https://pa-interp.github.io");

export default defineConfig({
  site,
  base,
  integrations: [{
    // Project pages live in public/<name>/index.html. The deployed site serves them at /<name>/, but the dev
    // server answers 404 for a folder in public/, so point folder addresses at their index.html here.
    name: "public-folder-index",
    hooks: {
      "astro:server:setup": ({ server }) => {
        server.middlewares.use((req, _res, next) => {
          const [path, query] = (req.url ?? "").split("?");
          const isFolder = path.endsWith("/") && path !== "/" && !path.includes("..");
          if (isFolder && existsSync(new URL(`./public${path}index.html`, import.meta.url))) {
            req.url = `${path}index.html${query ? `?${query}` : ""}`;
          }
          next();
        });
      }
    }
  }, {
    name: "goatcounter",
    hooks: {
      "astro:build:done": async ({ dir }) => {
        const endpoint = process.env.GOATCOUNTER_ENDPOINT;
        if (!endpoint) return;

        // Include project HTML copied from public/, which bypasses Astro layouts.
        const script = `<script data-goatcounter="${endpoint}" async src="https://gc.zgo.at/count.js"></script>`;
        for (const file of await readdir(dir, { recursive: true })) {
          if (!file.endsWith(".html")) continue;
          const url = new URL(file, dir);
          const html = await readFile(url, "utf8");
          if (html.includes("data-goatcounter=")) continue;
          await writeFile(url, html.replace("</head>", `${script}</head>`));
        }
      }
    }
  }],
  devToolbar: {
    enabled: false
  },
  output: "static"
});

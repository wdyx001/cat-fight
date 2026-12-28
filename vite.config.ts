import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";

const clientRoot = fileURLToPath(new URL("./client", import.meta.url));

export default defineConfig({
  // GitHub Pages 项目站点在 /cat-fight/ 子路径下；云服务器（HF Space 等）仍用根路径。
  base: process.env.GITHUB_PAGES === "1" ? "/cat-fight/" : "/",
  root: clientRoot,
  server: {
    host: "127.0.0.1",
    port: 5173,
    strictPort: true
  },
  build: {
    outDir: "../dist/client",
    emptyOutDir: true,
    rollupOptions: {
      input: {
        legacy: resolve(clientRoot, "index.html"),
        garden: resolve(clientRoot, "garden.html")
      }
    }
  }
});

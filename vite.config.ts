import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";

const clientRoot = fileURLToPath(new URL("./client", import.meta.url));

export default defineConfig({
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

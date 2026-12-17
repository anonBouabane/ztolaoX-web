import { fileURLToPath, URL } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";

// dev only: backend that the Vite proxy forwards /api to
const API_TARGET = "https://apiapp.ztolaox.la";

const redirectBaseWithoutSlash = (): Plugin => ({
  name: "redirect-base-without-slash",
  configureServer(server) {
    server.middlewares.use((req, res, next) => {
      const [path, query = ""] = (req.url ?? "").split("?");
      if (path === "/ztolaox") {
        res.statusCode = 302;
        res.setHeader("Location", `/ztolaox/${query ? `?${query}` : ""}`);
        res.end();
        return;
      }
      next();
    });
  },
});

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss(), redirectBaseWithoutSlash()],
    base: "/ztolaox/",
    resolve: {
      alias: {
        "@": fileURLToPath(new URL("./src", import.meta.url)),
      },
    },
    server: {
      // dev only: call the API through the dev server so the browser sees same-origin (no CORS)
      proxy: {
        "/api": {
          target: API_TARGET,
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/api/, ""),
        },
      },
    },
  };
});

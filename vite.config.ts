import react from "@vitejs/plugin-react";
import jotaiReactRefresh from "jotai/babel/plugin-react-refresh";
import path from "path";
import { defineConfig } from "vite";
import cesium from "vite-plugin-cesium";
import SemiPlugin from "vite-plugin-semi-theme";
import svgr from "vite-plugin-svgr";

import type { PluginOption } from "vite";

// https://vitejs.dev/config/
export default defineConfig(() => {
  const plugins: PluginOption[] = [
    react({ babel: { plugins: [jotaiReactRefresh] } }),
    svgr(),
    cesium(),
    SemiPlugin({
      theme: "@semi-bot/semi-theme-dde",
    }),
  ];
  return {
    plugins,
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "src"),
      },
    },
    server: {
      host: "127.0.0.1",
      port: 3000,
      https: false,
      proxy: {
        "/user/globallayer_ddeworld": {
          target: "http://carto.deep-time.org",
          changeOrigin: true,
        },
      },
    },
  };
});

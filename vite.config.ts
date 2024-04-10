import react from "@vitejs/plugin-react";
import jotaiReactRefresh from "jotai/babel/plugin-react-refresh";
import path from "path";
import { defineConfig } from "vite";
import cesium from "vite-plugin-cesium";
// @ts-ignore
import SemiPlugin from "vite-plugin-semi-theme";
import svgr from "vite-plugin-svgr";

import type { UserConfig } from "vite";

// https://vitejs.dev/config/
export default defineConfig(() => {
  const config: UserConfig = {
    plugins: [
      react({ babel: { plugins: [jotaiReactRefresh] } }),
      svgr(),
      cesium(),
      SemiPlugin({
        theme: "@semi-bot/semi-theme-dde",
      }),
    ],
    build: {
      rollupOptions: {
        output: {
          manualChunks: {
            lodash: ["lodash", "lodash-es"],
            echarts: ["echarts"],
            ui: ["@douyinfe/semi-ui"],
          },
        },
      },
    },
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "src"),
      },
    },
    server: {
      proxy: {
        "/platform-open": {
          // target: "https://dev-earth.deep-time.org/platform-open",
          target: "http://47.242.153.54:8087",
          changeOrigin: true,
          secure: true,
          bypass(req, res, options: any) {
            const proxyURL = options.target + options.rewrite(req.url);
            req.headers["x-real"] = proxyURL; //设置未生效
            res.setHeader("x-real", proxyURL); //设置响应头可以看到
          },
          rewrite: (path) => path.replace(/^\/platform-open/, ""),
        },
        "/alpha": {
          target: "https://alpha.deep-time.org/v1.0/api",
          changeOrigin: true,
          secure: true,
          bypass(req, res, options: any) {
            const proxyURL = options.target + options.rewrite(req.url);
            req.headers["x-real"] = proxyURL; //设置未生效
            res.setHeader("x-real", proxyURL); //设置响应头可以看到
          },
          rewrite: (path) => path.replace(/^\/alpha/, ""),
        },
      },
    },
  };
  return config;
});

// vite.config.ts
import react from "file:///E:/WORK/explorer-demo/explorer-demo/node_modules/@vitejs/plugin-react/dist/index.mjs";
import jotaiReactRefresh from "file:///E:/WORK/explorer-demo/explorer-demo/node_modules/jotai/esm/babel/plugin-react-refresh.mjs";
import path from "path";
import { defineConfig } from "file:///E:/WORK/explorer-demo/explorer-demo/node_modules/vite/dist/node/index.js";
import cesium from "file:///E:/WORK/explorer-demo/explorer-demo/node_modules/vite-plugin-cesium/dist/index.mjs";
import SemiPlugin from "file:///E:/WORK/explorer-demo/explorer-demo/node_modules/vite-plugin-semi-theme/index.js";
import svgr from "file:///E:/WORK/explorer-demo/explorer-demo/node_modules/vite-plugin-svgr/dist/index.js";
var __vite_injected_original_dirname = "E:\\WORK\\explorer-demo\\explorer-demo";
var vite_config_default = defineConfig(() => {
  const plugins = [
    react({ babel: { plugins: [jotaiReactRefresh] } }),
    svgr(),
    cesium(),
    SemiPlugin({
      theme: "@semi-bot/semi-theme-dde"
    })
  ];
  return {
    plugins,
    resolve: {
      alias: {
        "@": path.resolve(__vite_injected_original_dirname, "src")
      }
    }
  };
});
export {
  vite_config_default as default
};
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsidml0ZS5jb25maWcudHMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbImNvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9kaXJuYW1lID0gXCJFOlxcXFxXT1JLXFxcXGV4cGxvcmVyLWRlbW9cXFxcZXhwbG9yZXItZGVtb1wiO2NvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9maWxlbmFtZSA9IFwiRTpcXFxcV09SS1xcXFxleHBsb3Jlci1kZW1vXFxcXGV4cGxvcmVyLWRlbW9cXFxcdml0ZS5jb25maWcudHNcIjtjb25zdCBfX3ZpdGVfaW5qZWN0ZWRfb3JpZ2luYWxfaW1wb3J0X21ldGFfdXJsID0gXCJmaWxlOi8vL0U6L1dPUksvZXhwbG9yZXItZGVtby9leHBsb3Jlci1kZW1vL3ZpdGUuY29uZmlnLnRzXCI7aW1wb3J0IHJlYWN0IGZyb20gXCJAdml0ZWpzL3BsdWdpbi1yZWFjdFwiO1xyXG5pbXBvcnQgam90YWlSZWFjdFJlZnJlc2ggZnJvbSBcImpvdGFpL2JhYmVsL3BsdWdpbi1yZWFjdC1yZWZyZXNoXCI7XHJcbmltcG9ydCBwYXRoIGZyb20gXCJwYXRoXCI7XHJcbmltcG9ydCB7IGRlZmluZUNvbmZpZyB9IGZyb20gXCJ2aXRlXCI7XHJcbmltcG9ydCBjZXNpdW0gZnJvbSBcInZpdGUtcGx1Z2luLWNlc2l1bVwiO1xyXG5pbXBvcnQgU2VtaVBsdWdpbiBmcm9tIFwidml0ZS1wbHVnaW4tc2VtaS10aGVtZVwiO1xyXG5pbXBvcnQgc3ZnciBmcm9tIFwidml0ZS1wbHVnaW4tc3ZnclwiO1xyXG5cclxuaW1wb3J0IHR5cGUgeyBQbHVnaW5PcHRpb24gfSBmcm9tIFwidml0ZVwiO1xyXG5cclxuLy8gaHR0cHM6Ly92aXRlanMuZGV2L2NvbmZpZy9cclxuZXhwb3J0IGRlZmF1bHQgZGVmaW5lQ29uZmlnKCgpID0+IHtcclxuICBjb25zdCBwbHVnaW5zOiBQbHVnaW5PcHRpb25bXSA9IFtcclxuICAgIHJlYWN0KHsgYmFiZWw6IHsgcGx1Z2luczogW2pvdGFpUmVhY3RSZWZyZXNoXSB9IH0pLFxyXG4gICAgc3ZncigpLFxyXG4gICAgY2VzaXVtKCksXHJcbiAgICBTZW1pUGx1Z2luKHtcclxuICAgICAgdGhlbWU6IFwiQHNlbWktYm90L3NlbWktdGhlbWUtZGRlXCIsXHJcbiAgICB9KSxcclxuICBdO1xyXG4gIHJldHVybiB7XHJcbiAgICBwbHVnaW5zLFxyXG4gICAgcmVzb2x2ZToge1xyXG4gICAgICBhbGlhczoge1xyXG4gICAgICAgIFwiQFwiOiBwYXRoLnJlc29sdmUoX19kaXJuYW1lLCBcInNyY1wiKSxcclxuICAgICAgfSxcclxuICAgIH0sXHJcbiAgfTtcclxufSk7XHJcbiJdLAogICJtYXBwaW5ncyI6ICI7QUFBbVMsT0FBTyxXQUFXO0FBQ3JULE9BQU8sdUJBQXVCO0FBQzlCLE9BQU8sVUFBVTtBQUNqQixTQUFTLG9CQUFvQjtBQUM3QixPQUFPLFlBQVk7QUFDbkIsT0FBTyxnQkFBZ0I7QUFDdkIsT0FBTyxVQUFVO0FBTmpCLElBQU0sbUNBQW1DO0FBV3pDLElBQU8sc0JBQVEsYUFBYSxNQUFNO0FBQ2hDLFFBQU0sVUFBMEI7QUFBQSxJQUM5QixNQUFNLEVBQUUsT0FBTyxFQUFFLFNBQVMsQ0FBQyxpQkFBaUIsRUFBRSxFQUFFLENBQUM7QUFBQSxJQUNqRCxLQUFLO0FBQUEsSUFDTCxPQUFPO0FBQUEsSUFDUCxXQUFXO0FBQUEsTUFDVCxPQUFPO0FBQUEsSUFDVCxDQUFDO0FBQUEsRUFDSDtBQUNBLFNBQU87QUFBQSxJQUNMO0FBQUEsSUFDQSxTQUFTO0FBQUEsTUFDUCxPQUFPO0FBQUEsUUFDTCxLQUFLLEtBQUssUUFBUSxrQ0FBVyxLQUFLO0FBQUEsTUFDcEM7QUFBQSxJQUNGO0FBQUEsRUFDRjtBQUNGLENBQUM7IiwKICAibmFtZXMiOiBbXQp9Cg==

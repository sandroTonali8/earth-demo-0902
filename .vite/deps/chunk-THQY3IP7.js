import { __commonJS } from "./chunk-2LSFTFF7.js";

// browser-external:http
var require_http = __commonJS({
  "browser-external:http"(exports, module) {
    module.exports = Object.create(
      new Proxy(
        {},
        {
          get(_, key) {
            if (
              key !== "__esModule" &&
              key !== "__proto__" &&
              key !== "constructor" &&
              key !== "splice"
            ) {
              console.warn(
                `Module "http" has been externalized for browser compatibility. Cannot access "http.${key}" in client code. See http://vitejs.dev/guide/troubleshooting.html#module-externalized-for-browser-compatibility for more details.`,
              );
            }
          },
        },
      ),
    );
  },
});

export { require_http };
//# sourceMappingURL=chunk-THQY3IP7.js.map

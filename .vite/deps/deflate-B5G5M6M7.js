import { BaseDecoder } from "./chunk-GBMUQPQH.js";
import { inflate_1 } from "./chunk-JVK4MCCH.js";

import "./chunk-2LSFTFF7.js";

// node_modules/geotiff/dist-module/compression/deflate.js
var DeflateDecoder = class extends BaseDecoder {
  decodeBlock(buffer) {
    return inflate_1(new Uint8Array(buffer)).buffer;
  }
};
export { DeflateDecoder as default };
//# sourceMappingURL=deflate-B5G5M6M7.js.map

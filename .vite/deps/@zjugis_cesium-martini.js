import {
  BoundingSphere_default,
  Cartographic_default,
  Credit_default,
  Ellipsoid_default,
  Event_default,
  Math_default,
  OrientedBoundingBox_default,
  QuantizedMeshTerrainData_default,
  Rectangle_default,
  Resource_default,
  TerrainProvider_default,
  WebMercatorTilingScheme_default,
} from "./chunk-66CJD4J4.js";

import "./chunk-HX3QKG6S.js";
import "./chunk-4S6EBNRA.js";

import { __publicField } from "./chunk-2LSFTFF7.js";

// node_modules/@zjugis/cesium-martini/dist/es/index.js
var DefaultHeightmapResource = class {
  constructor(opts) {
    __publicField(this, "resource");
    __publicField(this, "tileSize", 256);
    __publicField(this, "maxZoom");
    __publicField(this, "skipOddLevels", false);
    __publicField(this, "contextQueue");
    __publicField(this, "getTilePixels", async (coords) => {
      const img = await this.loadImage(coords);
      return this.getPixels(img);
    });
    this.resource = Resource_default.createIfNeeded(opts.url);
    this.skipOddLevels = opts.skipOddLevels ?? false;
    this.tileSize = opts.tileSize ?? 256;
    this.maxZoom = opts.maxZoom ?? 15;
    this.contextQueue = [];
  }
  getCanvas() {
    let ctx = this.contextQueue.pop();
    if (ctx == null) {
      const canvas = document.createElement("canvas");
      canvas.width = this.tileSize;
      canvas.height = this.tileSize;
      const context = canvas.getContext("2d");
      if (context)
        ctx = {
          canvas,
          context,
        };
    }
    return ctx;
  }
  getPixels(img) {
    if (!img) return void 0;
    const canvasRef = this.getCanvas();
    if (!canvasRef) return void 0;
    const { context } = canvasRef;
    context.drawImage(img, 0, 0, this.tileSize, this.tileSize);
    const pixels = context.getImageData(0, 0, this.tileSize, this.tileSize);
    context.clearRect(0, 0, this.tileSize, this.tileSize);
    this.contextQueue.push(canvasRef);
    return pixels;
  }
  loadImage(tileCoords) {
    var _a;
    const { z, y } = tileCoords;
    return (_a = this.resource) == null
      ? void 0
      : _a
          .getDerivedResource({
            templateValues: {
              ...tileCoords,
              reverseY: Math.pow(2, z) - y - 1,
            },
            preserveQueryParameters: true,
          })
          .fetchImage();
  }
  getTileDataAvailable({ z }) {
    if (z == this.maxZoom) return true;
    if (z % 2 == 1 && this.skipOddLevels) return false;
    if (z > this.maxZoom) return false;
    return true;
  }
};
function decodeBase64(base64, enableUnicode) {
  var binaryString = atob(base64);
  if (enableUnicode) {
    var binaryView = new Uint8Array(binaryString.length);
    for (var i = 0, n = binaryString.length; i < n; ++i) {
      binaryView[i] = binaryString.charCodeAt(i);
    }
    return String.fromCharCode.apply(null, new Uint16Array(binaryView.buffer));
  }
  return binaryString;
}
function createURL(base64, sourcemapArg, enableUnicodeArg) {
  var sourcemap = sourcemapArg === void 0 ? null : sourcemapArg;
  var enableUnicode = enableUnicodeArg === void 0 ? false : enableUnicodeArg;
  var source = decodeBase64(base64, enableUnicode);
  var start = source.indexOf("\n", 10) + 1;
  var body =
    source.substring(start) +
    (sourcemap ? "//# sourceMappingURL=" + sourcemap : "");
  var blob = new Blob([body], { type: "application/javascript" });
  return URL.createObjectURL(blob);
}
function createBase64WorkerFactory(base64, sourcemapArg, enableUnicodeArg) {
  var url;
  return function WorkerFactory2(options) {
    url = url || createURL(base64, sourcemapArg, enableUnicodeArg);
    return new Worker(url, options);
  };
}
var WorkerFactory = createBase64WorkerFactory(
  "Lyogcm9sbHVwLXBsdWdpbi13ZWItd29ya2VyLWxvYWRlciAqLwooZnVuY3Rpb24gKCkgewoJJ3VzZSBzdHJpY3QnOwoKCWZ1bmN0aW9uIGdldERlZmF1bHRFeHBvcnRGcm9tQ2pzICh4KSB7CgkJcmV0dXJuIHggJiYgeC5fX2VzTW9kdWxlICYmIE9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHkuY2FsbCh4LCAnZGVmYXVsdCcpID8geFsnZGVmYXVsdCddIDogeDsKCX0KCglmdW5jdGlvbiBpb3RhJDEobikgewoJICB2YXIgcmVzdWx0ID0gbmV3IEFycmF5KG4pOwoJICBmb3IodmFyIGk9MDsgaTxuOyArK2kpIHsKCSAgICByZXN1bHRbaV0gPSBpOwoJICB9CgkgIHJldHVybiByZXN1bHQKCX0KCgl2YXIgaW90YV8xID0gaW90YSQxOwoKCS8qIQoJICogRGV0ZXJtaW5lIGlmIGFuIG9iamVjdCBpcyBhIEJ1ZmZlcgoJICoKCSAqIEBhdXRob3IgICBGZXJvc3MgQWJvdWtoYWRpamVoIDxodHRwczovL2Zlcm9zcy5vcmc+CgkgKiBAbGljZW5zZSAgTUlUCgkgKi8KCgkvLyBUaGUgX2lzQnVmZmVyIGNoZWNrIGlzIGZvciBTYWZhcmkgNS03IHN1cHBvcnQsIGJlY2F1c2UgaXQncyBtaXNzaW5nCgkvLyBPYmplY3QucHJvdG90eXBlLmNvbnN0cnVjdG9yLiBSZW1vdmUgdGhpcyBldmVudHVhbGx5Cgl2YXIgaXNCdWZmZXJfMSA9IGZ1bmN0aW9uIChvYmopIHsKCSAgcmV0dXJuIG9iaiAhPSBudWxsICYmIChpc0J1ZmZlciQxKG9iaikgfHwgaXNTbG93QnVmZmVyKG9iaikgfHwgISFvYmouX2lzQnVmZmVyKQoJfTsKCglmdW5jdGlvbiBpc0J1ZmZlciQxIChvYmopIHsKCSAgcmV0dXJuICEhb2JqLmNvbnN0cnVjdG9yICYmIHR5cGVvZiBvYmouY29uc3RydWN0b3IuaXNCdWZmZXIgPT09ICdmdW5jdGlvbicgJiYgb2JqLmNvbnN0cnVjdG9yLmlzQnVmZmVyKG9iaikKCX0KCgkvLyBGb3IgTm9kZSB2MC4xMCBzdXBwb3J0LiBSZW1vdmUgdGhpcyBldmVudHVhbGx5LgoJZnVuY3Rpb24gaXNTbG93QnVmZmVyIChvYmopIHsKCSAgcmV0dXJuIHR5cGVvZiBvYmoucmVhZEZsb2F0TEUgPT09ICdmdW5jdGlvbicgJiYgdHlwZW9mIG9iai5zbGljZSA9PT0gJ2Z1bmN0aW9uJyAmJiBpc0J1ZmZlciQxKG9iai5zbGljZSgwLCAwKSkKCX0KCgl2YXIgaW90YSA9IGlvdGFfMTsKCXZhciBpc0J1ZmZlciA9IGlzQnVmZmVyXzE7CgoJdmFyIGhhc1R5cGVkQXJyYXlzICA9ICgodHlwZW9mIEZsb2F0NjRBcnJheSkgIT09ICJ1bmRlZmluZWQiKTsKCglmdW5jdGlvbiBjb21wYXJlMXN0KGEsIGIpIHsKCSAgcmV0dXJuIGFbMF0gLSBiWzBdCgl9CgoJZnVuY3Rpb24gb3JkZXIoKSB7CgkgIHZhciBzdHJpZGUgPSB0aGlzLnN0cmlkZTsKCSAgdmFyIHRlcm1zID0gbmV3IEFycmF5KHN0cmlkZS5sZW5ndGgpOwoJICB2YXIgaTsKCSAgZm9yKGk9MDsgaTx0ZXJtcy5sZW5ndGg7ICsraSkgewoJICAgIHRlcm1zW2ldID0gW01hdGguYWJzKHN0cmlkZVtpXSksIGldOwoJICB9CgkgIHRlcm1zLnNvcnQoY29tcGFyZTFzdCk7CgkgIHZhciByZXN1bHQgPSBuZXcgQXJyYXkodGVybXMubGVuZ3RoKTsKCSAgZm9yKGk9MDsgaTxyZXN1bHQubGVuZ3RoOyArK2kpIHsKCSAgICByZXN1bHRbaV0gPSB0ZXJtc1tpXVsxXTsKCSAgfQoJICByZXR1cm4gcmVzdWx0Cgl9CgoJZnVuY3Rpb24gY29tcGlsZUNvbnN0cnVjdG9yKGR0eXBlLCBkaW1lbnNpb24pIHsKCSAgdmFyIGNsYXNzTmFtZSA9IFsiVmlldyIsIGRpbWVuc2lvbiwgImQiLCBkdHlwZV0uam9pbigiIik7CgkgIGlmKGRpbWVuc2lvbiA8IDApIHsKCSAgICBjbGFzc05hbWUgPSAiVmlld19OaWwiICsgZHR5cGU7CgkgIH0KCSAgdmFyIHVzZUdldHRlcnMgPSAoZHR5cGUgPT09ICJnZW5lcmljIik7CgoJICBpZihkaW1lbnNpb24gPT09IC0xKSB7CgkgICAgLy9TcGVjaWFsIGNhc2UgZm9yIHRyaXZpYWwgYXJyYXlzCgkgICAgdmFyIGNvZGUgPQoJICAgICAgImZ1bmN0aW9uICIrY2xhc3NOYW1lKyIoYSl7dGhpcy5kYXRhPWE7fTtcCnZhciBwcm90bz0iK2NsYXNzTmFtZSsiLnByb3RvdHlwZTtcCnByb3RvLmR0eXBlPSciK2R0eXBlKyInO1wKcHJvdG8uaW5kZXg9ZnVuY3Rpb24oKXtyZXR1cm4gLTF9O1wKcHJvdG8uc2l6ZT0wO1wKcHJvdG8uZGltZW5zaW9uPS0xO1wKcHJvdG8uc2hhcGU9cHJvdG8uc3RyaWRlPXByb3RvLm9yZGVyPVtdO1wKcHJvdG8ubG89cHJvdG8uaGk9cHJvdG8udHJhbnNwb3NlPXByb3RvLnN0ZXA9XApmdW5jdGlvbigpe3JldHVybiBuZXcgIitjbGFzc05hbWUrIih0aGlzLmRhdGEpO307XApwcm90by5nZXQ9cHJvdG8uc2V0PWZ1bmN0aW9uKCl7fTtcCnByb3RvLnBpY2s9ZnVuY3Rpb24oKXtyZXR1cm4gbnVsbH07XApyZXR1cm4gZnVuY3Rpb24gY29uc3RydWN0XyIrY2xhc3NOYW1lKyIoYSl7cmV0dXJuIG5ldyAiK2NsYXNzTmFtZSsiKGEpO30iOwoJICAgIHZhciBwcm9jZWR1cmUgPSBuZXcgRnVuY3Rpb24oY29kZSk7CgkgICAgcmV0dXJuIHByb2NlZHVyZSgpCgkgIH0gZWxzZSBpZihkaW1lbnNpb24gPT09IDApIHsKCSAgICAvL1NwZWNpYWwgY2FzZSBmb3IgMGQgYXJyYXlzCgkgICAgdmFyIGNvZGUgPQoJICAgICAgImZ1bmN0aW9uICIrY2xhc3NOYW1lKyIoYSxkKSB7XAp0aGlzLmRhdGEgPSBhO1wKdGhpcy5vZmZzZXQgPSBkXAp9O1wKdmFyIHByb3RvPSIrY2xhc3NOYW1lKyIucHJvdG90eXBlO1wKcHJvdG8uZHR5cGU9JyIrZHR5cGUrIic7XApwcm90by5pbmRleD1mdW5jdGlvbigpe3JldHVybiB0aGlzLm9mZnNldH07XApwcm90by5kaW1lbnNpb249MDtcCnByb3RvLnNpemU9MTtcCnByb3RvLnNoYXBlPVwKcHJvdG8uc3RyaWRlPVwKcHJvdG8ub3JkZXI9W107XApwcm90by5sbz1cCnByb3RvLmhpPVwKcHJvdG8udHJhbnNwb3NlPVwKcHJvdG8uc3RlcD1mdW5jdGlvbiAiK2NsYXNzTmFtZSsiX2NvcHkoKSB7XApyZXR1cm4gbmV3ICIrY2xhc3NOYW1lKyIodGhpcy5kYXRhLHRoaXMub2Zmc2V0KVwKfTtcCnByb3RvLnBpY2s9ZnVuY3Rpb24gIitjbGFzc05hbWUrIl9waWNrKCl7XApyZXR1cm4gVHJpdmlhbEFycmF5KHRoaXMuZGF0YSk7XAp9O1wKcHJvdG8udmFsdWVPZj1wcm90by5nZXQ9ZnVuY3Rpb24gIitjbGFzc05hbWUrIl9nZXQoKXtcCnJldHVybiAiKyh1c2VHZXR0ZXJzID8gInRoaXMuZGF0YS5nZXQodGhpcy5vZmZzZXQpIiA6ICJ0aGlzLmRhdGFbdGhpcy5vZmZzZXRdIikrCgkifTtcCnByb3RvLnNldD1mdW5jdGlvbiAiK2NsYXNzTmFtZSsiX3NldCh2KXtcCnJldHVybiAiKyh1c2VHZXR0ZXJzID8gInRoaXMuZGF0YS5zZXQodGhpcy5vZmZzZXQsdikiIDogInRoaXMuZGF0YVt0aGlzLm9mZnNldF09diIpKyJcCn07XApyZXR1cm4gZnVuY3Rpb24gY29uc3RydWN0XyIrY2xhc3NOYW1lKyIoYSxiLGMsZCl7cmV0dXJuIG5ldyAiK2NsYXNzTmFtZSsiKGEsZCl9IjsKCSAgICB2YXIgcHJvY2VkdXJlID0gbmV3IEZ1bmN0aW9uKCJUcml2aWFsQXJyYXkiLCBjb2RlKTsKCSAgICByZXR1cm4gcHJvY2VkdXJlKENBQ0hFRF9DT05TVFJVQ1RPUlNbZHR5cGVdWzBdKQoJICB9CgoJICB2YXIgY29kZSA9IFsiJ3VzZSBzdHJpY3QnIl07CgoJICAvL0NyZWF0ZSBjb25zdHJ1Y3RvciBmb3IgdmlldwoJICB2YXIgaW5kaWNlcyA9IGlvdGEoZGltZW5zaW9uKTsKCSAgdmFyIGFyZ3MgPSBpbmRpY2VzLm1hcChmdW5jdGlvbihpKSB7IHJldHVybiAiaSIraSB9KTsKCSAgdmFyIGluZGV4X3N0ciA9ICJ0aGlzLm9mZnNldCsiICsgaW5kaWNlcy5tYXAoZnVuY3Rpb24oaSkgewoJICAgICAgICByZXR1cm4gInRoaXMuc3RyaWRlWyIgKyBpICsgIl0qaSIgKyBpCgkgICAgICB9KS5qb2luKCIrIik7CgkgIHZhciBzaGFwZUFyZyA9IGluZGljZXMubWFwKGZ1bmN0aW9uKGkpIHsKCSAgICAgIHJldHVybiAiYiIraQoJICAgIH0pLmpvaW4oIiwiKTsKCSAgdmFyIHN0cmlkZUFyZyA9IGluZGljZXMubWFwKGZ1bmN0aW9uKGkpIHsKCSAgICAgIHJldHVybiAiYyIraQoJICAgIH0pLmpvaW4oIiwiKTsKCSAgY29kZS5wdXNoKAoJICAgICJmdW5jdGlvbiAiK2NsYXNzTmFtZSsiKGEsIiArIHNoYXBlQXJnICsgIiwiICsgc3RyaWRlQXJnICsgIixkKXt0aGlzLmRhdGE9YSIsCgkgICAgICAidGhpcy5zaGFwZT1bIiArIHNoYXBlQXJnICsgIl0iLAoJICAgICAgInRoaXMuc3RyaWRlPVsiICsgc3RyaWRlQXJnICsgIl0iLAoJICAgICAgInRoaXMub2Zmc2V0PWR8MH0iLAoJICAgICJ2YXIgcHJvdG89IitjbGFzc05hbWUrIi5wcm90b3R5cGUiLAoJICAgICJwcm90by5kdHlwZT0nIitkdHlwZSsiJyIsCgkgICAgInByb3RvLmRpbWVuc2lvbj0iK2RpbWVuc2lvbik7CgoJICAvL3ZpZXcuc2l6ZToKCSAgY29kZS5wdXNoKCJPYmplY3QuZGVmaW5lUHJvcGVydHkocHJvdG8sJ3NpemUnLHtnZXQ6ZnVuY3Rpb24gIitjbGFzc05hbWUrIl9zaXplKCl7XApyZXR1cm4gIitpbmRpY2VzLm1hcChmdW5jdGlvbihpKSB7IHJldHVybiAidGhpcy5zaGFwZVsiK2krIl0iIH0pLmpvaW4oIioiKSwKCSJ9fSkiKTsKCgkgIC8vdmlldy5vcmRlcjoKCSAgaWYoZGltZW5zaW9uID09PSAxKSB7CgkgICAgY29kZS5wdXNoKCJwcm90by5vcmRlcj1bMF0iKTsKCSAgfSBlbHNlIHsKCSAgICBjb2RlLnB1c2goIk9iamVjdC5kZWZpbmVQcm9wZXJ0eShwcm90bywnb3JkZXInLHtnZXQ6Iik7CgkgICAgaWYoZGltZW5zaW9uIDwgNCkgewoJICAgICAgY29kZS5wdXNoKCJmdW5jdGlvbiAiK2NsYXNzTmFtZSsiX29yZGVyKCl7Iik7CgkgICAgICBpZihkaW1lbnNpb24gPT09IDIpIHsKCSAgICAgICAgY29kZS5wdXNoKCJyZXR1cm4gKE1hdGguYWJzKHRoaXMuc3RyaWRlWzBdKT5NYXRoLmFicyh0aGlzLnN0cmlkZVsxXSkpP1sxLDBdOlswLDFdfX0pIik7CgkgICAgICB9IGVsc2UgaWYoZGltZW5zaW9uID09PSAzKSB7CgkgICAgICAgIGNvZGUucHVzaCgKCSJ2YXIgczA9TWF0aC5hYnModGhpcy5zdHJpZGVbMF0pLHMxPU1hdGguYWJzKHRoaXMuc3RyaWRlWzFdKSxzMj1NYXRoLmFicyh0aGlzLnN0cmlkZVsyXSk7XAppZihzMD5zMSl7XAppZihzMT5zMil7XApyZXR1cm4gWzIsMSwwXTtcCn1lbHNlIGlmKHMwPnMyKXtcCnJldHVybiBbMSwyLDBdO1wKfWVsc2V7XApyZXR1cm4gWzEsMCwyXTtcCn1cCn1lbHNlIGlmKHMwPnMyKXtcCnJldHVybiBbMiwwLDFdO1wKfWVsc2UgaWYoczI+czEpe1wKcmV0dXJuIFswLDEsMl07XAp9ZWxzZXtcCnJldHVybiBbMCwyLDFdO1wKfX19KSIpOwoJICAgICAgfQoJICAgIH0gZWxzZSB7CgkgICAgICBjb2RlLnB1c2goIk9SREVSfSkiKTsKCSAgICB9CgkgIH0KCgkgIC8vdmlldy5zZXQoaTAsIC4uLiwgdik6CgkgIGNvZGUucHVzaCgKCSJwcm90by5zZXQ9ZnVuY3Rpb24gIitjbGFzc05hbWUrIl9zZXQoIithcmdzLmpvaW4oIiwiKSsiLHYpeyIpOwoJICBpZih1c2VHZXR0ZXJzKSB7CgkgICAgY29kZS5wdXNoKCJyZXR1cm4gdGhpcy5kYXRhLnNldCgiK2luZGV4X3N0cisiLHYpfSIpOwoJICB9IGVsc2UgewoJICAgIGNvZGUucHVzaCgicmV0dXJuIHRoaXMuZGF0YVsiK2luZGV4X3N0cisiXT12fSIpOwoJICB9CgoJICAvL3ZpZXcuZ2V0KGkwLCAuLi4pOgoJICBjb2RlLnB1c2goInByb3RvLmdldD1mdW5jdGlvbiAiK2NsYXNzTmFtZSsiX2dldCgiK2FyZ3Muam9pbigiLCIpKyIpeyIpOwoJICBpZih1c2VHZXR0ZXJzKSB7CgkgICAgY29kZS5wdXNoKCJyZXR1cm4gdGhpcy5kYXRhLmdldCgiK2luZGV4X3N0cisiKX0iKTsKCSAgfSBlbHNlIHsKCSAgICBjb2RlLnB1c2goInJldHVybiB0aGlzLmRhdGFbIitpbmRleF9zdHIrIl19Iik7CgkgIH0KCgkgIC8vdmlldy5pbmRleDoKCSAgY29kZS5wdXNoKAoJICAgICJwcm90by5pbmRleD1mdW5jdGlvbiAiK2NsYXNzTmFtZSsiX2luZGV4KCIsIGFyZ3Muam9pbigpLCAiKXtyZXR1cm4gIitpbmRleF9zdHIrIn0iKTsKCgkgIC8vdmlldy5oaSgpOgoJICBjb2RlLnB1c2goInByb3RvLmhpPWZ1bmN0aW9uICIrY2xhc3NOYW1lKyJfaGkoIithcmdzLmpvaW4oIiwiKSsiKXtyZXR1cm4gbmV3ICIrY2xhc3NOYW1lKyIodGhpcy5kYXRhLCIrCgkgICAgaW5kaWNlcy5tYXAoZnVuY3Rpb24oaSkgewoJICAgICAgcmV0dXJuIFsiKHR5cGVvZiBpIixpLCIhPT0nbnVtYmVyJ3x8aSIsaSwiPDApP3RoaXMuc2hhcGVbIiwgaSwgIl06aSIsIGksInwwIl0uam9pbigiIikKCSAgICB9KS5qb2luKCIsIikrIiwiKwoJICAgIGluZGljZXMubWFwKGZ1bmN0aW9uKGkpIHsKCSAgICAgIHJldHVybiAidGhpcy5zdHJpZGVbIitpICsgIl0iCgkgICAgfSkuam9pbigiLCIpKyIsdGhpcy5vZmZzZXQpfSIpOwoKCSAgLy92aWV3LmxvKCk6CgkgIHZhciBhX3ZhcnMgPSBpbmRpY2VzLm1hcChmdW5jdGlvbihpKSB7IHJldHVybiAiYSIraSsiPXRoaXMuc2hhcGVbIitpKyJdIiB9KTsKCSAgdmFyIGNfdmFycyA9IGluZGljZXMubWFwKGZ1bmN0aW9uKGkpIHsgcmV0dXJuICJjIitpKyI9dGhpcy5zdHJpZGVbIitpKyJdIiB9KTsKCSAgY29kZS5wdXNoKCJwcm90by5sbz1mdW5jdGlvbiAiK2NsYXNzTmFtZSsiX2xvKCIrYXJncy5qb2luKCIsIikrIil7dmFyIGI9dGhpcy5vZmZzZXQsZD0wLCIrYV92YXJzLmpvaW4oIiwiKSsiLCIrY192YXJzLmpvaW4oIiwiKSk7CgkgIGZvcih2YXIgaT0wOyBpPGRpbWVuc2lvbjsgKytpKSB7CgkgICAgY29kZS5wdXNoKAoJImlmKHR5cGVvZiBpIitpKyI9PT0nbnVtYmVyJyYmaSIraSsiPj0wKXtcCmQ9aSIraSsifDA7XApiKz1jIitpKyIqZDtcCmEiK2krIi09ZH0iKTsKCSAgfQoJICBjb2RlLnB1c2goInJldHVybiBuZXcgIitjbGFzc05hbWUrIih0aGlzLmRhdGEsIisKCSAgICBpbmRpY2VzLm1hcChmdW5jdGlvbihpKSB7CgkgICAgICByZXR1cm4gImEiK2kKCSAgICB9KS5qb2luKCIsIikrIiwiKwoJICAgIGluZGljZXMubWFwKGZ1bmN0aW9uKGkpIHsKCSAgICAgIHJldHVybiAiYyIraQoJICAgIH0pLmpvaW4oIiwiKSsiLGIpfSIpOwoKCSAgLy92aWV3LnN0ZXAoKToKCSAgY29kZS5wdXNoKCJwcm90by5zdGVwPWZ1bmN0aW9uICIrY2xhc3NOYW1lKyJfc3RlcCgiK2FyZ3Muam9pbigiLCIpKyIpe3ZhciAiKwoJICAgIGluZGljZXMubWFwKGZ1bmN0aW9uKGkpIHsKCSAgICAgIHJldHVybiAiYSIraSsiPXRoaXMuc2hhcGVbIitpKyJdIgoJICAgIH0pLmpvaW4oIiwiKSsiLCIrCgkgICAgaW5kaWNlcy5tYXAoZnVuY3Rpb24oaSkgewoJICAgICAgcmV0dXJuICJiIitpKyI9dGhpcy5zdHJpZGVbIitpKyJdIgoJICAgIH0pLmpvaW4oIiwiKSsiLGM9dGhpcy5vZmZzZXQsZD0wLGNlaWw9TWF0aC5jZWlsIik7CgkgIGZvcih2YXIgaT0wOyBpPGRpbWVuc2lvbjsgKytpKSB7CgkgICAgY29kZS5wdXNoKAoJImlmKHR5cGVvZiBpIitpKyI9PT0nbnVtYmVyJyl7XApkPWkiK2krInwwO1wKaWYoZDwwKXtcCmMrPWIiK2krIiooYSIraSsiLTEpO1wKYSIraSsiPWNlaWwoLWEiK2krIi9kKVwKfWVsc2V7XAphIitpKyI9Y2VpbChhIitpKyIvZClcCn1cCmIiK2krIio9ZFwKfSIpOwoJICB9CgkgIGNvZGUucHVzaCgicmV0dXJuIG5ldyAiK2NsYXNzTmFtZSsiKHRoaXMuZGF0YSwiKwoJICAgIGluZGljZXMubWFwKGZ1bmN0aW9uKGkpIHsKCSAgICAgIHJldHVybiAiYSIgKyBpCgkgICAgfSkuam9pbigiLCIpKyIsIisKCSAgICBpbmRpY2VzLm1hcChmdW5jdGlvbihpKSB7CgkgICAgICByZXR1cm4gImIiICsgaQoJICAgIH0pLmpvaW4oIiwiKSsiLGMpfSIpOwoKCSAgLy92aWV3LnRyYW5zcG9zZSgpOgoJICB2YXIgdFNoYXBlID0gbmV3IEFycmF5KGRpbWVuc2lvbik7CgkgIHZhciB0U3RyaWRlID0gbmV3IEFycmF5KGRpbWVuc2lvbik7CgkgIGZvcih2YXIgaT0wOyBpPGRpbWVuc2lvbjsgKytpKSB7CgkgICAgdFNoYXBlW2ldID0gImFbaSIraSsiXSI7CgkgICAgdFN0cmlkZVtpXSA9ICJiW2kiK2krIl0iOwoJICB9CgkgIGNvZGUucHVzaCgicHJvdG8udHJhbnNwb3NlPWZ1bmN0aW9uICIrY2xhc3NOYW1lKyJfdHJhbnNwb3NlKCIrYXJncysiKXsiKwoJICAgIGFyZ3MubWFwKGZ1bmN0aW9uKG4saWR4KSB7IHJldHVybiBuICsgIj0oIiArIG4gKyAiPT09dW5kZWZpbmVkPyIgKyBpZHggKyAiOiIgKyBuICsgInwwKSJ9KS5qb2luKCI7IiksCgkgICAgInZhciBhPXRoaXMuc2hhcGUsYj10aGlzLnN0cmlkZTtyZXR1cm4gbmV3ICIrY2xhc3NOYW1lKyIodGhpcy5kYXRhLCIrdFNoYXBlLmpvaW4oIiwiKSsiLCIrdFN0cmlkZS5qb2luKCIsIikrIix0aGlzLm9mZnNldCl9Iik7CgoJICAvL3ZpZXcucGljaygpOgoJICBjb2RlLnB1c2goInByb3RvLnBpY2s9ZnVuY3Rpb24gIitjbGFzc05hbWUrIl9waWNrKCIrYXJncysiKXt2YXIgYT1bXSxiPVtdLGM9dGhpcy5vZmZzZXQiKTsKCSAgZm9yKHZhciBpPTA7IGk8ZGltZW5zaW9uOyArK2kpIHsKCSAgICBjb2RlLnB1c2goImlmKHR5cGVvZiBpIitpKyI9PT0nbnVtYmVyJyYmaSIraSsiPj0wKXtjPShjK3RoaXMuc3RyaWRlWyIraSsiXSppIitpKyIpfDB9ZWxzZXthLnB1c2godGhpcy5zaGFwZVsiK2krIl0pO2IucHVzaCh0aGlzLnN0cmlkZVsiK2krIl0pfSIpOwoJICB9CgkgIGNvZGUucHVzaCgidmFyIGN0b3I9Q1RPUl9MSVNUW2EubGVuZ3RoKzFdO3JldHVybiBjdG9yKHRoaXMuZGF0YSxhLGIsYyl9Iik7CgoJICAvL0FkZCByZXR1cm4gc3RhdGVtZW50CgkgIGNvZGUucHVzaCgicmV0dXJuIGZ1bmN0aW9uIGNvbnN0cnVjdF8iK2NsYXNzTmFtZSsiKGRhdGEsc2hhcGUsc3RyaWRlLG9mZnNldCl7cmV0dXJuIG5ldyAiK2NsYXNzTmFtZSsiKGRhdGEsIisKCSAgICBpbmRpY2VzLm1hcChmdW5jdGlvbihpKSB7CgkgICAgICByZXR1cm4gInNoYXBlWyIraSsiXSIKCSAgICB9KS5qb2luKCIsIikrIiwiKwoJICAgIGluZGljZXMubWFwKGZ1bmN0aW9uKGkpIHsKCSAgICAgIHJldHVybiAic3RyaWRlWyIraSsiXSIKCSAgICB9KS5qb2luKCIsIikrIixvZmZzZXQpfSIpOwoKCSAgLy9Db21waWxlIHByb2NlZHVyZQoJICB2YXIgcHJvY2VkdXJlID0gbmV3IEZ1bmN0aW9uKCJDVE9SX0xJU1QiLCAiT1JERVIiLCBjb2RlLmpvaW4oIlxuIikpOwoJICByZXR1cm4gcHJvY2VkdXJlKENBQ0hFRF9DT05TVFJVQ1RPUlNbZHR5cGVdLCBvcmRlcikKCX0KCglmdW5jdGlvbiBhcnJheURUeXBlKGRhdGEpIHsKCSAgaWYoaXNCdWZmZXIoZGF0YSkpIHsKCSAgICByZXR1cm4gImJ1ZmZlciIKCSAgfQoJICBpZihoYXNUeXBlZEFycmF5cykgewoJICAgIHN3aXRjaChPYmplY3QucHJvdG90eXBlLnRvU3RyaW5nLmNhbGwoZGF0YSkpIHsKCSAgICAgIGNhc2UgIltvYmplY3QgRmxvYXQ2NEFycmF5XSI6CgkgICAgICAgIHJldHVybiAiZmxvYXQ2NCIKCSAgICAgIGNhc2UgIltvYmplY3QgRmxvYXQzMkFycmF5XSI6CgkgICAgICAgIHJldHVybiAiZmxvYXQzMiIKCSAgICAgIGNhc2UgIltvYmplY3QgSW50OEFycmF5XSI6CgkgICAgICAgIHJldHVybiAiaW50OCIKCSAgICAgIGNhc2UgIltvYmplY3QgSW50MTZBcnJheV0iOgoJICAgICAgICByZXR1cm4gImludDE2IgoJICAgICAgY2FzZSAiW29iamVjdCBJbnQzMkFycmF5XSI6CgkgICAgICAgIHJldHVybiAiaW50MzIiCgkgICAgICBjYXNlICJbb2JqZWN0IFVpbnQ4QXJyYXldIjoKCSAgICAgICAgcmV0dXJuICJ1aW50OCIKCSAgICAgIGNhc2UgIltvYmplY3QgVWludDE2QXJyYXldIjoKCSAgICAgICAgcmV0dXJuICJ1aW50MTYiCgkgICAgICBjYXNlICJbb2JqZWN0IFVpbnQzMkFycmF5XSI6CgkgICAgICAgIHJldHVybiAidWludDMyIgoJICAgICAgY2FzZSAiW29iamVjdCBVaW50OENsYW1wZWRBcnJheV0iOgoJICAgICAgICByZXR1cm4gInVpbnQ4X2NsYW1wZWQiCgkgICAgICBjYXNlICJbb2JqZWN0IEJpZ0ludDY0QXJyYXldIjoKCSAgICAgICAgcmV0dXJuICJiaWdpbnQ2NCIKCSAgICAgIGNhc2UgIltvYmplY3QgQmlnVWludDY0QXJyYXldIjoKCSAgICAgICAgcmV0dXJuICJiaWd1aW50NjQiCgkgICAgfQoJICB9CgkgIGlmKEFycmF5LmlzQXJyYXkoZGF0YSkpIHsKCSAgICByZXR1cm4gImFycmF5IgoJICB9CgkgIHJldHVybiAiZ2VuZXJpYyIKCX0KCgl2YXIgQ0FDSEVEX0NPTlNUUlVDVE9SUyA9IHsKCSAgImZsb2F0MzIiOltdLAoJICAiZmxvYXQ2NCI6W10sCgkgICJpbnQ4IjpbXSwKCSAgImludDE2IjpbXSwKCSAgImludDMyIjpbXSwKCSAgInVpbnQ4IjpbXSwKCSAgInVpbnQxNiI6W10sCgkgICJ1aW50MzIiOltdLAoJICAiYXJyYXkiOltdLAoJICAidWludDhfY2xhbXBlZCI6W10sCgkgICJiaWdpbnQ2NCI6IFtdLAoJICAiYmlndWludDY0IjogW10sCgkgICJidWZmZXIiOltdLAoJICAiZ2VuZXJpYyI6W10KCX0KCgk7CglmdW5jdGlvbiB3cmFwcGVkTkRBcnJheUN0b3IoZGF0YSwgc2hhcGUsIHN0cmlkZSwgb2Zmc2V0KSB7CgkgIGlmKGRhdGEgPT09IHVuZGVmaW5lZCkgewoJICAgIHZhciBjdG9yID0gQ0FDSEVEX0NPTlNUUlVDVE9SUy5hcnJheVswXTsKCSAgICByZXR1cm4gY3RvcihbXSkKCSAgfSBlbHNlIGlmKHR5cGVvZiBkYXRhID09PSAibnVtYmVyIikgewoJICAgIGRhdGEgPSBbZGF0YV07CgkgIH0KCSAgaWYoc2hhcGUgPT09IHVuZGVmaW5lZCkgewoJICAgIHNoYXBlID0gWyBkYXRhLmxlbmd0aCBdOwoJICB9CgkgIHZhciBkID0gc2hhcGUubGVuZ3RoOwoJICBpZihzdHJpZGUgPT09IHVuZGVmaW5lZCkgewoJICAgIHN0cmlkZSA9IG5ldyBBcnJheShkKTsKCSAgICBmb3IodmFyIGk9ZC0xLCBzej0xOyBpPj0wOyAtLWkpIHsKCSAgICAgIHN0cmlkZVtpXSA9IHN6OwoJICAgICAgc3ogKj0gc2hhcGVbaV07CgkgICAgfQoJICB9CgkgIGlmKG9mZnNldCA9PT0gdW5kZWZpbmVkKSB7CgkgICAgb2Zmc2V0ID0gMDsKCSAgICBmb3IodmFyIGk9MDsgaTxkOyArK2kpIHsKCSAgICAgIGlmKHN0cmlkZVtpXSA8IDApIHsKCSAgICAgICAgb2Zmc2V0IC09IChzaGFwZVtpXS0xKSpzdHJpZGVbaV07CgkgICAgICB9CgkgICAgfQoJICB9CgkgIHZhciBkdHlwZSA9IGFycmF5RFR5cGUoZGF0YSk7CgkgIHZhciBjdG9yX2xpc3QgPSBDQUNIRURfQ09OU1RSVUNUT1JTW2R0eXBlXTsKCSAgd2hpbGUoY3Rvcl9saXN0Lmxlbmd0aCA8PSBkKzEpIHsKCSAgICBjdG9yX2xpc3QucHVzaChjb21waWxlQ29uc3RydWN0b3IoZHR5cGUsIGN0b3JfbGlzdC5sZW5ndGgtMSkpOwoJICB9CgkgIHZhciBjdG9yID0gY3Rvcl9saXN0W2QrMV07CgkgIHJldHVybiBjdG9yKGRhdGEsIHNoYXBlLCBzdHJpZGUsIG9mZnNldCkKCX0KCgl2YXIgbmRhcnJheSA9IHdyYXBwZWROREFycmF5Q3RvcjsKCgl2YXIgbmRhcnJheSQxID0gLypAX19QVVJFX18qL2dldERlZmF1bHRFeHBvcnRGcm9tQ2pzKG5kYXJyYXkpOwoKCWNsYXNzIE1hcnRpbmkgewoJICBncmlkU2l6ZTsKCSAgbnVtVHJpYW5nbGVzOwoJICBudW1QYXJlbnRUcmlhbmdsZXM7CgkgIGluZGljZXM7CgkgIGNvb3JkczsKCSAgY29uc3RydWN0b3IoZ3JpZFNpemUgPSAyNTcpIHsKCSAgICB0aGlzLmdyaWRTaXplID0gZ3JpZFNpemU7CgkgICAgY29uc3QgdGlsZVNpemUgPSBncmlkU2l6ZSAtIDE7CgkgICAgaWYgKHRpbGVTaXplICYgdGlsZVNpemUgLSAxKQoJICAgICAgdGhyb3cgbmV3IEVycm9yKAoJICAgICAgICBgRXhwZWN0ZWQgZ3JpZCBzaXplIHRvIGJlIDJebisxLCBnb3QgJHtncmlkU2l6ZX0uYAoJICAgICAgKTsKCSAgICB0aGlzLm51bVRyaWFuZ2xlcyA9IHRpbGVTaXplICogdGlsZVNpemUgKiAyIC0gMjsKCSAgICB0aGlzLm51bVBhcmVudFRyaWFuZ2xlcyA9IHRoaXMubnVtVHJpYW5nbGVzIC0gdGlsZVNpemUgKiB0aWxlU2l6ZTsKCSAgICB0aGlzLmluZGljZXMgPSBuZXcgVWludDMyQXJyYXkodGhpcy5ncmlkU2l6ZSAqIHRoaXMuZ3JpZFNpemUpOwoJICAgIHRoaXMuY29vcmRzID0gbmV3IFVpbnQxNkFycmF5KHRoaXMubnVtVHJpYW5nbGVzICogNCk7CgkgICAgZm9yIChsZXQgaSA9IDA7IGkgPCB0aGlzLm51bVRyaWFuZ2xlczsgaSsrKSB7CgkgICAgICBsZXQgaWQgPSBpICsgMjsKCSAgICAgIGxldCBheCA9IDAsIGF5ID0gMCwgYnggPSAwLCBieSA9IDAsIGN4ID0gMCwgY3kgPSAwOwoJICAgICAgaWYgKGlkICYgMSkgewoJICAgICAgICBieCA9IGJ5ID0gY3ggPSB0aWxlU2l6ZTsKCSAgICAgIH0gZWxzZSB7CgkgICAgICAgIGF4ID0gYXkgPSBjeSA9IHRpbGVTaXplOwoJICAgICAgfQoJICAgICAgd2hpbGUgKChpZCA+Pj0gMSkgPiAxKSB7CgkgICAgICAgIGNvbnN0IG14ID0gYXggKyBieCA+PiAxOwoJICAgICAgICBjb25zdCBteSA9IGF5ICsgYnkgPj4gMTsKCSAgICAgICAgaWYgKGlkICYgMSkgewoJICAgICAgICAgIGJ4ID0gYXg7CgkgICAgICAgICAgYnkgPSBheTsKCSAgICAgICAgICBheCA9IGN4OwoJICAgICAgICAgIGF5ID0gY3k7CgkgICAgICAgIH0gZWxzZSB7CgkgICAgICAgICAgYXggPSBieDsKCSAgICAgICAgICBheSA9IGJ5OwoJICAgICAgICAgIGJ4ID0gY3g7CgkgICAgICAgICAgYnkgPSBjeTsKCSAgICAgICAgfQoJICAgICAgICBjeCA9IG14OwoJICAgICAgICBjeSA9IG15OwoJICAgICAgfQoJICAgICAgY29uc3QgayA9IGkgKiA0OwoJICAgICAgdGhpcy5jb29yZHNbayArIDBdID0gYXg7CgkgICAgICB0aGlzLmNvb3Jkc1trICsgMV0gPSBheTsKCSAgICAgIHRoaXMuY29vcmRzW2sgKyAyXSA9IGJ4OwoJICAgICAgdGhpcy5jb29yZHNbayArIDNdID0gYnk7CgkgICAgfQoJICB9CgkgIGNyZWF0ZVRpbGUodGVycmFpbikgewoJICAgIHJldHVybiBuZXcgVGlsZSh0ZXJyYWluLCB0aGlzKTsKCSAgfQoJfQoJY2xhc3MgVGlsZSB7CgkgIHRlcnJhaW47CgkgIG1hcnRpbmk7CgkgIGVycm9yczsKCSAgY29uc3RydWN0b3IodGVycmFpbiwgbWFydGluaSkgewoJICAgIGNvbnN0IHNpemUgPSBtYXJ0aW5pLmdyaWRTaXplOwoJICAgIGlmICh0ZXJyYWluLmxlbmd0aCAhPT0gc2l6ZSAqIHNpemUpCgkgICAgICB0aHJvdyBuZXcgRXJyb3IoCgkgICAgICAgIGBFeHBlY3RlZCB0ZXJyYWluIGRhdGEgb2YgbGVuZ3RoICR7c2l6ZSAqIHNpemV9ICgke3NpemV9IHggJHtzaXplfSksIGdvdCAke3RlcnJhaW4ubGVuZ3RofS5gCgkgICAgICApOwoJICAgIHRoaXMudGVycmFpbiA9IHRlcnJhaW47CgkgICAgdGhpcy5tYXJ0aW5pID0gbWFydGluaTsKCSAgICB0aGlzLmVycm9ycyA9IG5ldyBGbG9hdDMyQXJyYXkodGVycmFpbi5sZW5ndGgpOwoJICAgIHRoaXMudXBkYXRlKCk7CgkgIH0KCSAgdXBkYXRlKCkgewoJICAgIGNvbnN0IHsgbnVtVHJpYW5nbGVzLCBudW1QYXJlbnRUcmlhbmdsZXMsIGNvb3JkcywgZ3JpZFNpemU6IHNpemUgfSA9IHRoaXMubWFydGluaTsKCSAgICBjb25zdCB7IHRlcnJhaW4sIGVycm9ycyB9ID0gdGhpczsKCSAgICBmb3IgKGxldCBpID0gbnVtVHJpYW5nbGVzIC0gMTsgaSA+PSAwOyBpLS0pIHsKCSAgICAgIGNvbnN0IGsgPSBpICogNDsKCSAgICAgIGNvbnN0IGF4ID0gY29vcmRzW2sgKyAwXTsKCSAgICAgIGNvbnN0IGF5ID0gY29vcmRzW2sgKyAxXTsKCSAgICAgIGNvbnN0IGJ4ID0gY29vcmRzW2sgKyAyXTsKCSAgICAgIGNvbnN0IGJ5ID0gY29vcmRzW2sgKyAzXTsKCSAgICAgIGNvbnN0IG14ID0gYXggKyBieCA+PiAxOwoJICAgICAgY29uc3QgbXkgPSBheSArIGJ5ID4+IDE7CgkgICAgICBjb25zdCBjeCA9IG14ICsgbXkgLSBheTsKCSAgICAgIGNvbnN0IGN5ID0gbXkgKyBheCAtIG14OwoJICAgICAgY29uc3QgaW50ZXJwb2xhdGVkSGVpZ2h0ID0gKHRlcnJhaW5bYXkgKiBzaXplICsgYXhdICsgdGVycmFpbltieSAqIHNpemUgKyBieF0pIC8gMjsKCSAgICAgIGNvbnN0IG1pZGRsZUluZGV4ID0gbXkgKiBzaXplICsgbXg7CgkgICAgICBjb25zdCBtaWRkbGVFcnJvciA9IE1hdGguYWJzKGludGVycG9sYXRlZEhlaWdodCAtIHRlcnJhaW5bbWlkZGxlSW5kZXhdKTsKCSAgICAgIGVycm9yc1ttaWRkbGVJbmRleF0gPSBNYXRoLm1heChlcnJvcnNbbWlkZGxlSW5kZXhdLCBtaWRkbGVFcnJvcik7CgkgICAgICBpZiAoaSA8IG51bVBhcmVudFRyaWFuZ2xlcykgewoJICAgICAgICBjb25zdCBsZWZ0Q2hpbGRJbmRleCA9IChheSArIGN5ID4+IDEpICogc2l6ZSArIChheCArIGN4ID4+IDEpOwoJICAgICAgICBjb25zdCByaWdodENoaWxkSW5kZXggPSAoYnkgKyBjeSA+PiAxKSAqIHNpemUgKyAoYnggKyBjeCA+PiAxKTsKCSAgICAgICAgZXJyb3JzW21pZGRsZUluZGV4XSA9IE1hdGgubWF4KGVycm9yc1ttaWRkbGVJbmRleF0sIGVycm9yc1tsZWZ0Q2hpbGRJbmRleF0sIGVycm9yc1tyaWdodENoaWxkSW5kZXhdKTsKCSAgICAgIH0KCSAgICB9CgkgIH0KCSAgZ2V0TWVzaChtYXhFcnJvciA9IDAsIG1heExlbmd0aCkgewoJICAgIGNvbnN0IHsgZ3JpZFNpemU6IHNpemUsIGluZGljZXMgfSA9IHRoaXMubWFydGluaTsKCSAgICBjb25zdCB7IGVycm9ycyB9ID0gdGhpczsKCSAgICBsZXQgbnVtVmVydGljZXMgPSAwOwoJICAgIGxldCBudW1UcmlhbmdsZXMgPSAwOwoJICAgIGNvbnN0IG1heCA9IHNpemUgLSAxOwoJICAgIGNvbnN0IG1heFNjYWxlID0gbWF4TGVuZ3RoIHx8IHNpemU7CgkgICAgaW5kaWNlcy5maWxsKDApOwoJICAgIGZ1bmN0aW9uIGNvdW50RWxlbWVudHMoYXgsIGF5LCBieCwgYnksIGN4LCBjeSkgewoJICAgICAgY29uc3QgbXggPSBheCArIGJ4ID4+IDE7CgkgICAgICBjb25zdCBteSA9IGF5ICsgYnkgPj4gMTsKCSAgICAgIGNvbnN0IGxlZ0xlbmd0aCA9IE1hdGguYWJzKGF4IC0gY3gpICsgTWF0aC5hYnMoYXkgLSBjeSk7CgkgICAgICBpZiAobGVnTGVuZ3RoID4gMSAmJiBlcnJvcnNbbXkgKiBzaXplICsgbXhdID4gbWF4RXJyb3IgfHwgbGVnTGVuZ3RoID4gbWF4U2NhbGUpIHsKCSAgICAgICAgY291bnRFbGVtZW50cyhjeCwgY3ksIGF4LCBheSwgbXgsIG15KTsKCSAgICAgICAgY291bnRFbGVtZW50cyhieCwgYnksIGN4LCBjeSwgbXgsIG15KTsKCSAgICAgIH0gZWxzZSB7CgkgICAgICAgIGluZGljZXNbYXkgKiBzaXplICsgYXhdID0gaW5kaWNlc1theSAqIHNpemUgKyBheF0gfHwgKytudW1WZXJ0aWNlczsKCSAgICAgICAgaW5kaWNlc1tieSAqIHNpemUgKyBieF0gPSBpbmRpY2VzW2J5ICogc2l6ZSArIGJ4XSB8fCArK251bVZlcnRpY2VzOwoJICAgICAgICBpbmRpY2VzW2N5ICogc2l6ZSArIGN4XSA9IGluZGljZXNbY3kgKiBzaXplICsgY3hdIHx8ICsrbnVtVmVydGljZXM7CgkgICAgICAgIG51bVRyaWFuZ2xlcysrOwoJICAgICAgfQoJICAgIH0KCSAgICBjb3VudEVsZW1lbnRzKDAsIDAsIG1heCwgbWF4LCBtYXgsIDApOwoJICAgIGNvdW50RWxlbWVudHMobWF4LCBtYXgsIDAsIDAsIDAsIG1heCk7CgkgICAgY29uc3QgdmVydGljZXMgPSBuZXcgVWludDE2QXJyYXkobnVtVmVydGljZXMgKiAyKTsKCSAgICBjb25zdCB0cmlhbmdsZXMgPSBuZXcgVWludDMyQXJyYXkobnVtVHJpYW5nbGVzICogMyk7CgkgICAgbGV0IHRyaUluZGV4ID0gMDsKCSAgICBmdW5jdGlvbiBwcm9jZXNzVHJpYW5nbGUoYXgsIGF5LCBieCwgYnksIGN4LCBjeSkgewoJICAgICAgY29uc3QgbXggPSBheCArIGJ4ID4+IDE7CgkgICAgICBjb25zdCBteSA9IGF5ICsgYnkgPj4gMTsKCSAgICAgIGNvbnN0IGxlZ0xlbmd0aCA9IE1hdGguYWJzKGF4IC0gY3gpICsgTWF0aC5hYnMoYXkgLSBjeSk7CgkgICAgICBpZiAobGVnTGVuZ3RoID4gMSAmJiBlcnJvcnNbbXkgKiBzaXplICsgbXhdID4gbWF4RXJyb3IgfHwgbGVnTGVuZ3RoID4gbWF4U2NhbGUpIHsKCSAgICAgICAgcHJvY2Vzc1RyaWFuZ2xlKGN4LCBjeSwgYXgsIGF5LCBteCwgbXkpOwoJICAgICAgICBwcm9jZXNzVHJpYW5nbGUoYngsIGJ5LCBjeCwgY3ksIG14LCBteSk7CgkgICAgICB9IGVsc2UgewoJICAgICAgICBjb25zdCBhID0gaW5kaWNlc1theSAqIHNpemUgKyBheF0gLSAxOwoJICAgICAgICBjb25zdCBiID0gaW5kaWNlc1tieSAqIHNpemUgKyBieF0gLSAxOwoJICAgICAgICBjb25zdCBjID0gaW5kaWNlc1tjeSAqIHNpemUgKyBjeF0gLSAxOwoJICAgICAgICB2ZXJ0aWNlc1syICogYV0gPSBheDsKCSAgICAgICAgdmVydGljZXNbMiAqIGEgKyAxXSA9IGF5OwoJICAgICAgICB2ZXJ0aWNlc1syICogYl0gPSBieDsKCSAgICAgICAgdmVydGljZXNbMiAqIGIgKyAxXSA9IGJ5OwoJICAgICAgICB2ZXJ0aWNlc1syICogY10gPSBjeDsKCSAgICAgICAgdmVydGljZXNbMiAqIGMgKyAxXSA9IGN5OwoJICAgICAgICB0cmlhbmdsZXNbdHJpSW5kZXgrK10gPSBhOwoJICAgICAgICB0cmlhbmdsZXNbdHJpSW5kZXgrK10gPSBiOwoJICAgICAgICB0cmlhbmdsZXNbdHJpSW5kZXgrK10gPSBjOwoJICAgICAgfQoJICAgIH0KCSAgICBwcm9jZXNzVHJpYW5nbGUoMCwgMCwgbWF4LCBtYXgsIG1heCwgMCk7CgkgICAgcHJvY2Vzc1RyaWFuZ2xlKG1heCwgbWF4LCAwLCAwLCAwLCBtYXgpOwoJICAgIHJldHVybiB7IHZlcnRpY2VzLCB0cmlhbmdsZXMgfTsKCSAgfQoJfQoKCWZ1bmN0aW9uIG1hcGJveFRlcnJhaW5Ub0dyaWQocG5nLCBpbnRlcnZhbCwgb2Zmc2V0KSB7CgkgIGNvbnN0IGdyaWRTaXplID0gcG5nLnNoYXBlWzBdICsgMTsKCSAgY29uc3QgdGVycmFpbiA9IG5ldyBGbG9hdDMyQXJyYXkoZ3JpZFNpemUgKiBncmlkU2l6ZSk7CgkgIGNvbnN0IHRpbGVTaXplID0gcG5nLnNoYXBlWzBdOwoJICBpbnRlcnZhbCA9IGludGVydmFsID8/IDAuMTsKCSAgb2Zmc2V0ID0gb2Zmc2V0ID8/IC0xZTQ7CgkgIGZvciAobGV0IHkgPSAwOyB5IDwgdGlsZVNpemU7IHkrKykgewoJICAgIGZvciAobGV0IHggPSAwOyB4IDwgdGlsZVNpemU7IHgrKykgewoJICAgICAgY29uc3QgeWMgPSB5OwoJICAgICAgY29uc3QgciA9IHBuZy5nZXQoeCwgeWMsIDApOwoJICAgICAgY29uc3QgZyA9IHBuZy5nZXQoeCwgeWMsIDEpOwoJICAgICAgY29uc3QgYiA9IHBuZy5nZXQoeCwgeWMsIDIpOwoJICAgICAgdGVycmFpblt5ICogZ3JpZFNpemUgKyB4XSA9IHIgKiAyNTYgKiAyNTYgKiBpbnRlcnZhbCArIGcgKiAyNTYgKiBpbnRlcnZhbCArIGIgKiBpbnRlcnZhbCArIG9mZnNldDsKCSAgICB9CgkgIH0KCSAgZm9yIChsZXQgeCA9IDA7IHggPCBncmlkU2l6ZSAtIDE7IHgrKykgewoJICAgIHRlcnJhaW5bZ3JpZFNpemUgKiAoZ3JpZFNpemUgLSAxKSArIHhdID0gdGVycmFpbltncmlkU2l6ZSAqIChncmlkU2l6ZSAtIDIpICsgeF07CgkgIH0KCSAgZm9yIChsZXQgeSA9IDA7IHkgPCBncmlkU2l6ZTsgeSsrKSB7CgkgICAgdGVycmFpbltncmlkU2l6ZSAqIHkgKyBncmlkU2l6ZSAtIDFdID0gdGVycmFpbltncmlkU2l6ZSAqIHkgKyBncmlkU2l6ZSAtIDJdOwoJICB9CgkgIHJldHVybiB0ZXJyYWluOwoJfQoJZnVuY3Rpb24gY3JlYXRlUXVhbnRpemVkTWVzaERhdGEodGlsZSwgbWVzaCwgdGlsZVNpemUpIHsKCSAgY29uc3QgeHZhbHMgPSBbXTsKCSAgY29uc3QgeXZhbHMgPSBbXTsKCSAgY29uc3QgaGVpZ2h0TWV0ZXJzID0gW107CgkgIGNvbnN0IG5vcnRoSW5kaWNlcyA9IFtdOwoJICBjb25zdCBzb3V0aEluZGljZXMgPSBbXTsKCSAgY29uc3QgZWFzdEluZGljZXMgPSBbXTsKCSAgY29uc3Qgd2VzdEluZGljZXMgPSBbXTsKCSAgbGV0IG1pbmltdW1IZWlnaHQgPSBJbmZpbml0eTsKCSAgbGV0IG1heGltdW1IZWlnaHQgPSAtSW5maW5pdHk7CgkgIGNvbnN0IHNjYWxhciA9IDMyNzY4IC8gdGlsZVNpemU7CgkgIGZvciAobGV0IGl4ID0gMDsgaXggPCBtZXNoLnZlcnRpY2VzLmxlbmd0aCAvIDI7IGl4KyspIHsKCSAgICBjb25zdCB2ZXJ0ZXhJeCA9IGl4OwoJICAgIGNvbnN0IHB4ID0gbWVzaC52ZXJ0aWNlc1tpeCAqIDJdOwoJICAgIGNvbnN0IHB5ID0gbWVzaC52ZXJ0aWNlc1tpeCAqIDIgKyAxXTsKCSAgICBjb25zdCBoZWlnaHQgPSB0aWxlLnRlcnJhaW5bcHkgKiAodGlsZVNpemUgKyAxKSArIHB4XTsKCSAgICBpZiAoaGVpZ2h0ID4gbWF4aW11bUhlaWdodCkKCSAgICAgIG1heGltdW1IZWlnaHQgPSBoZWlnaHQ7CgkgICAgaWYgKGhlaWdodCA8IG1pbmltdW1IZWlnaHQpCgkgICAgICBtaW5pbXVtSGVpZ2h0ID0gaGVpZ2h0OwoJICAgIGhlaWdodE1ldGVycy5wdXNoKGhlaWdodCk7CgkgICAgaWYgKHB5ID09IDApCgkgICAgICBub3J0aEluZGljZXMucHVzaCh2ZXJ0ZXhJeCk7CgkgICAgaWYgKHB5ID09IHRpbGVTaXplKQoJICAgICAgc291dGhJbmRpY2VzLnB1c2godmVydGV4SXgpOwoJICAgIGlmIChweCA9PSAwKQoJICAgICAgd2VzdEluZGljZXMucHVzaCh2ZXJ0ZXhJeCk7CgkgICAgaWYgKHB4ID09IHRpbGVTaXplKQoJICAgICAgZWFzdEluZGljZXMucHVzaCh2ZXJ0ZXhJeCk7CgkgICAgbGV0IHh2ID0gcHggKiBzY2FsYXI7CgkgICAgbGV0IHl2ID0gKHRpbGVTaXplIC0gcHkpICogc2NhbGFyOwoJICAgIHh2YWxzLnB1c2goeHYpOwoJICAgIHl2YWxzLnB1c2goeXYpOwoJICB9CgkgIGNvbnN0IGhlaWdodFJhbmdlID0gbWF4aW11bUhlaWdodCAtIG1pbmltdW1IZWlnaHQ7CgkgIGNvbnN0IGhlaWdodHMgPSBoZWlnaHRNZXRlcnMubWFwKChkKSA9PiB7CgkgICAgaWYgKGhlaWdodFJhbmdlIDwgMSkKCSAgICAgIHJldHVybiAwOwoJICAgIHJldHVybiAoZCAtIG1pbmltdW1IZWlnaHQpICogKDMyNzY3IC8gaGVpZ2h0UmFuZ2UpOwoJICB9KTsKCSAgY29uc3QgdHJpYW5nbGVzID0gbmV3IFVpbnQxNkFycmF5KG1lc2gudHJpYW5nbGVzKTsKCSAgY29uc3QgcXVhbnRpemVkVmVydGljZXMgPSBuZXcgVWludDE2QXJyYXkoCgkgICAgLy92ZXJ0cwoJICAgIFsuLi54dmFscywgLi4ueXZhbHMsIC4uLmhlaWdodHNdCgkgICk7CgkgIHJldHVybiB7CgkgICAgbWluaW11bUhlaWdodCwKCSAgICBtYXhpbXVtSGVpZ2h0LAoJICAgIHF1YW50aXplZFZlcnRpY2VzLAoJICAgIGluZGljZXM6IHRyaWFuZ2xlcywKCSAgICB3ZXN0SW5kaWNlcywKCSAgICBzb3V0aEluZGljZXMsCgkgICAgZWFzdEluZGljZXMsCgkgICAgbm9ydGhJbmRpY2VzCgkgIH07Cgl9CglsZXQgbWFydGluaTsKCWZ1bmN0aW9uIGRlY29kZVRlcnJhaW4ocGFyYW1ldGVycykgewoJICBjb25zdCB7IGltYWdlRGF0YSwgdGlsZVNpemUgPSAyNTYsIGVycm9yTGV2ZWwsIGludGVydmFsLCBvZmZzZXQgfSA9IHBhcmFtZXRlcnM7CgkgIGNvbnN0IHBpeGVscyA9IG5kYXJyYXkkMSgKCSAgICBuZXcgVWludDhBcnJheShpbWFnZURhdGEpLAoJICAgIFt0aWxlU2l6ZSwgdGlsZVNpemUsIDRdLAoJICAgIFs0LCA0ICogdGlsZVNpemUsIDFdLAoJICAgIDAKCSAgKTsKCSAgbWFydGluaSA/PyAobWFydGluaSA9IG5ldyBNYXJ0aW5pKHRpbGVTaXplICsgMSkpOwoJICBjb25zdCB0ZXJyYWluID0gbWFwYm94VGVycmFpblRvR3JpZChwaXhlbHMsIGludGVydmFsLCBvZmZzZXQpOwoJICBjb25zdCB0aWxlID0gbWFydGluaS5jcmVhdGVUaWxlKHRlcnJhaW4pOwoJICBjb25zdCBtZXNoID0gdGlsZS5nZXRNZXNoKGVycm9yTGV2ZWwsIHBhcmFtZXRlcnMubWF4TGVuZ3RoKTsKCSAgcmV0dXJuIGNyZWF0ZVF1YW50aXplZE1lc2hEYXRhKHRpbGUsIG1lc2gsIHRpbGVTaXplKTsKCX0KCgljb25zdCB3b3JrID0gc2VsZjsKCXdvcmsub25tZXNzYWdlID0gZnVuY3Rpb24obXNnKSB7CgkgIGNvbnN0IHsgaWQsIHBheWxvYWQgfSA9IG1zZy5kYXRhOwoJICBpZiAoaWQgPT0gbnVsbCkKCSAgICByZXR1cm47CgkgIGxldCBvYmplY3RzID0gW107CgkgIGxldCByZXMgPSBudWxsOwoJICB0cnkgewoJICAgIHJlcyA9IGRlY29kZVRlcnJhaW4ocGF5bG9hZCk7CgkgICAgb2JqZWN0cy5wdXNoKHJlcy5pbmRpY2VzLmJ1ZmZlcik7CgkgICAgb2JqZWN0cy5wdXNoKHJlcy5xdWFudGl6ZWRWZXJ0aWNlcy5idWZmZXIpOwoJICAgIHdvcmsucG9zdE1lc3NhZ2UoeyBpZCwgcGF5bG9hZDogcmVzIH0sIG9iamVjdHMpOwoJICB9IGNhdGNoIChlcnIpIHsKCSAgICB3b3JrLnBvc3RNZXNzYWdlKHsgaWQsIGVycjogU3RyaW5nKGVycikgfSk7CgkgIH0gZmluYWxseSB7CgkgICAgcmVzID0gbnVsbDsKCSAgICBvYmplY3RzID0gW107CgkgIH0KCX07Cgp9KSgpOwovLyMgc291cmNlTWFwcGluZ1VSTD13b3JrZXIuanMubWFwCgo=",
  null,
  false,
);
var resolves = {};
var rejects = {};
var globalMsgId = 0;
async function sendMessage(worker, payload, transferableObjects) {
  const msgId = globalMsgId++;
  const msg = {
    id: msgId,
    payload,
  };
  return new Promise(function (resolve, reject) {
    resolves[msgId] = resolve;
    rejects[msgId] = reject;
    worker.postMessage(msg, transferableObjects);
  });
}
function handleMessage(msg) {
  const { id, err, payload } = msg.data;
  if (payload) {
    const resolve = resolves[id];
    if (resolve) {
      resolve(payload);
    }
  } else {
    const reject = rejects[id];
    if (reject) {
      if (err) {
        reject(err);
      } else {
        reject("Got nothing");
      }
    }
  }
  delete resolves[id];
  delete rejects[id];
}
var WorkerFarm = class {
  constructor() {
    __publicField(this, "worker");
    this.worker = new WorkerFactory();
    this.worker.onmessage = handleMessage;
  }
  async scheduleTask(params, transferableObjects) {
    return await sendMessage(this.worker, params, transferableObjects);
  }
};
function getDefaultExportFromCjs(x) {
  return x && x.__esModule && Object.prototype.hasOwnProperty.call(x, "default")
    ? x["default"]
    : x;
}
function iota$1(n) {
  var result = new Array(n);
  for (var i = 0; i < n; ++i) {
    result[i] = i;
  }
  return result;
}
var iota_1 = iota$1;
var isBuffer_1 = function (obj) {
  return (
    obj != null && (isBuffer$1(obj) || isSlowBuffer(obj) || !!obj._isBuffer)
  );
};
function isBuffer$1(obj) {
  return (
    !!obj.constructor &&
    typeof obj.constructor.isBuffer === "function" &&
    obj.constructor.isBuffer(obj)
  );
}
function isSlowBuffer(obj) {
  return (
    typeof obj.readFloatLE === "function" &&
    typeof obj.slice === "function" &&
    isBuffer$1(obj.slice(0, 0))
  );
}
var iota = iota_1;
var isBuffer = isBuffer_1;
var hasTypedArrays = typeof Float64Array !== "undefined";
function compare1st(a, b) {
  return a[0] - b[0];
}
function order() {
  var stride = this.stride;
  var terms = new Array(stride.length);
  var i;
  for (i = 0; i < terms.length; ++i) {
    terms[i] = [Math.abs(stride[i]), i];
  }
  terms.sort(compare1st);
  var result = new Array(terms.length);
  for (i = 0; i < result.length; ++i) {
    result[i] = terms[i][1];
  }
  return result;
}
function compileConstructor(dtype, dimension) {
  var className = ["View", dimension, "d", dtype].join("");
  if (dimension < 0) {
    className = "View_Nil" + dtype;
  }
  var useGetters = dtype === "generic";
  if (dimension === -1) {
    var code =
      "function " +
      className +
      "(a){this.data=a;};var proto=" +
      className +
      ".prototype;proto.dtype='" +
      dtype +
      "';proto.index=function(){return -1};proto.size=0;proto.dimension=-1;proto.shape=proto.stride=proto.order=[];proto.lo=proto.hi=proto.transpose=proto.step=function(){return new " +
      className +
      "(this.data);};proto.get=proto.set=function(){};proto.pick=function(){return null};return function construct_" +
      className +
      "(a){return new " +
      className +
      "(a);}";
    var procedure = new Function(code);
    return procedure();
  } else if (dimension === 0) {
    var code =
      "function " +
      className +
      "(a,d) {this.data = a;this.offset = d};var proto=" +
      className +
      ".prototype;proto.dtype='" +
      dtype +
      "';proto.index=function(){return this.offset};proto.dimension=0;proto.size=1;proto.shape=proto.stride=proto.order=[];proto.lo=proto.hi=proto.transpose=proto.step=function " +
      className +
      "_copy() {return new " +
      className +
      "(this.data,this.offset)};proto.pick=function " +
      className +
      "_pick(){return TrivialArray(this.data);};proto.valueOf=proto.get=function " +
      className +
      "_get(){return " +
      (useGetters ? "this.data.get(this.offset)" : "this.data[this.offset]") +
      "};proto.set=function " +
      className +
      "_set(v){return " +
      (useGetters
        ? "this.data.set(this.offset,v)"
        : "this.data[this.offset]=v") +
      "};return function construct_" +
      className +
      "(a,b,c,d){return new " +
      className +
      "(a,d)}";
    var procedure = new Function("TrivialArray", code);
    return procedure(CACHED_CONSTRUCTORS[dtype][0]);
  }
  var code = ["'use strict'"];
  var indices = iota(dimension);
  var args = indices.map(function (i2) {
    return "i" + i2;
  });
  var index_str =
    "this.offset+" +
    indices
      .map(function (i2) {
        return "this.stride[" + i2 + "]*i" + i2;
      })
      .join("+");
  var shapeArg = indices
    .map(function (i2) {
      return "b" + i2;
    })
    .join(",");
  var strideArg = indices
    .map(function (i2) {
      return "c" + i2;
    })
    .join(",");
  code.push(
    "function " +
      className +
      "(a," +
      shapeArg +
      "," +
      strideArg +
      ",d){this.data=a",
    "this.shape=[" + shapeArg + "]",
    "this.stride=[" + strideArg + "]",
    "this.offset=d|0}",
    "var proto=" + className + ".prototype",
    "proto.dtype='" + dtype + "'",
    "proto.dimension=" + dimension,
  );
  code.push(
    "Object.defineProperty(proto,'size',{get:function " +
      className +
      "_size(){return " +
      indices
        .map(function (i2) {
          return "this.shape[" + i2 + "]";
        })
        .join("*"),
    "}})",
  );
  if (dimension === 1) {
    code.push("proto.order=[0]");
  } else {
    code.push("Object.defineProperty(proto,'order',{get:");
    if (dimension < 4) {
      code.push("function " + className + "_order(){");
      if (dimension === 2) {
        code.push(
          "return (Math.abs(this.stride[0])>Math.abs(this.stride[1]))?[1,0]:[0,1]}})",
        );
      } else if (dimension === 3) {
        code.push(
          "var s0=Math.abs(this.stride[0]),s1=Math.abs(this.stride[1]),s2=Math.abs(this.stride[2]);if(s0>s1){if(s1>s2){return [2,1,0];}else if(s0>s2){return [1,2,0];}else{return [1,0,2];}}else if(s0>s2){return [2,0,1];}else if(s2>s1){return [0,1,2];}else{return [0,2,1];}}})",
        );
      }
    } else {
      code.push("ORDER})");
    }
  }
  code.push(
    "proto.set=function " + className + "_set(" + args.join(",") + ",v){",
  );
  if (useGetters) {
    code.push("return this.data.set(" + index_str + ",v)}");
  } else {
    code.push("return this.data[" + index_str + "]=v}");
  }
  code.push(
    "proto.get=function " + className + "_get(" + args.join(",") + "){",
  );
  if (useGetters) {
    code.push("return this.data.get(" + index_str + ")}");
  } else {
    code.push("return this.data[" + index_str + "]}");
  }
  code.push(
    "proto.index=function " + className + "_index(",
    args.join(),
    "){return " + index_str + "}",
  );
  code.push(
    "proto.hi=function " +
      className +
      "_hi(" +
      args.join(",") +
      "){return new " +
      className +
      "(this.data," +
      indices
        .map(function (i2) {
          return [
            "(typeof i",
            i2,
            "!=='number'||i",
            i2,
            "<0)?this.shape[",
            i2,
            "]:i",
            i2,
            "|0",
          ].join("");
        })
        .join(",") +
      "," +
      indices
        .map(function (i2) {
          return "this.stride[" + i2 + "]";
        })
        .join(",") +
      ",this.offset)}",
  );
  var a_vars = indices.map(function (i2) {
    return "a" + i2 + "=this.shape[" + i2 + "]";
  });
  var c_vars = indices.map(function (i2) {
    return "c" + i2 + "=this.stride[" + i2 + "]";
  });
  code.push(
    "proto.lo=function " +
      className +
      "_lo(" +
      args.join(",") +
      "){var b=this.offset,d=0," +
      a_vars.join(",") +
      "," +
      c_vars.join(","),
  );
  for (var i = 0; i < dimension; ++i) {
    code.push(
      "if(typeof i" +
        i +
        "==='number'&&i" +
        i +
        ">=0){d=i" +
        i +
        "|0;b+=c" +
        i +
        "*d;a" +
        i +
        "-=d}",
    );
  }
  code.push(
    "return new " +
      className +
      "(this.data," +
      indices
        .map(function (i2) {
          return "a" + i2;
        })
        .join(",") +
      "," +
      indices
        .map(function (i2) {
          return "c" + i2;
        })
        .join(",") +
      ",b)}",
  );
  code.push(
    "proto.step=function " +
      className +
      "_step(" +
      args.join(",") +
      "){var " +
      indices
        .map(function (i2) {
          return "a" + i2 + "=this.shape[" + i2 + "]";
        })
        .join(",") +
      "," +
      indices
        .map(function (i2) {
          return "b" + i2 + "=this.stride[" + i2 + "]";
        })
        .join(",") +
      ",c=this.offset,d=0,ceil=Math.ceil",
  );
  for (var i = 0; i < dimension; ++i) {
    code.push(
      "if(typeof i" +
        i +
        "==='number'){d=i" +
        i +
        "|0;if(d<0){c+=b" +
        i +
        "*(a" +
        i +
        "-1);a" +
        i +
        "=ceil(-a" +
        i +
        "/d)}else{a" +
        i +
        "=ceil(a" +
        i +
        "/d)}b" +
        i +
        "*=d}",
    );
  }
  code.push(
    "return new " +
      className +
      "(this.data," +
      indices
        .map(function (i2) {
          return "a" + i2;
        })
        .join(",") +
      "," +
      indices
        .map(function (i2) {
          return "b" + i2;
        })
        .join(",") +
      ",c)}",
  );
  var tShape = new Array(dimension);
  var tStride = new Array(dimension);
  for (var i = 0; i < dimension; ++i) {
    tShape[i] = "a[i" + i + "]";
    tStride[i] = "b[i" + i + "]";
  }
  code.push(
    "proto.transpose=function " +
      className +
      "_transpose(" +
      args +
      "){" +
      args
        .map(function (n, idx) {
          return n + "=(" + n + "===undefined?" + idx + ":" + n + "|0)";
        })
        .join(";"),
    "var a=this.shape,b=this.stride;return new " +
      className +
      "(this.data," +
      tShape.join(",") +
      "," +
      tStride.join(",") +
      ",this.offset)}",
  );
  code.push(
    "proto.pick=function " +
      className +
      "_pick(" +
      args +
      "){var a=[],b=[],c=this.offset",
  );
  for (var i = 0; i < dimension; ++i) {
    code.push(
      "if(typeof i" +
        i +
        "==='number'&&i" +
        i +
        ">=0){c=(c+this.stride[" +
        i +
        "]*i" +
        i +
        ")|0}else{a.push(this.shape[" +
        i +
        "]);b.push(this.stride[" +
        i +
        "])}",
    );
  }
  code.push("var ctor=CTOR_LIST[a.length+1];return ctor(this.data,a,b,c)}");
  code.push(
    "return function construct_" +
      className +
      "(data,shape,stride,offset){return new " +
      className +
      "(data," +
      indices
        .map(function (i2) {
          return "shape[" + i2 + "]";
        })
        .join(",") +
      "," +
      indices
        .map(function (i2) {
          return "stride[" + i2 + "]";
        })
        .join(",") +
      ",offset)}",
  );
  var procedure = new Function("CTOR_LIST", "ORDER", code.join("\n"));
  return procedure(CACHED_CONSTRUCTORS[dtype], order);
}
function arrayDType(data) {
  if (isBuffer(data)) {
    return "buffer";
  }
  if (hasTypedArrays) {
    switch (Object.prototype.toString.call(data)) {
      case "[object Float64Array]":
        return "float64";
      case "[object Float32Array]":
        return "float32";
      case "[object Int8Array]":
        return "int8";
      case "[object Int16Array]":
        return "int16";
      case "[object Int32Array]":
        return "int32";
      case "[object Uint8Array]":
        return "uint8";
      case "[object Uint16Array]":
        return "uint16";
      case "[object Uint32Array]":
        return "uint32";
      case "[object Uint8ClampedArray]":
        return "uint8_clamped";
      case "[object BigInt64Array]":
        return "bigint64";
      case "[object BigUint64Array]":
        return "biguint64";
    }
  }
  if (Array.isArray(data)) {
    return "array";
  }
  return "generic";
}
var CACHED_CONSTRUCTORS = {
  float32: [],
  float64: [],
  int8: [],
  int16: [],
  int32: [],
  uint8: [],
  uint16: [],
  uint32: [],
  array: [],
  uint8_clamped: [],
  bigint64: [],
  biguint64: [],
  buffer: [],
  generic: [],
};
function wrappedNDArrayCtor(data, shape, stride, offset) {
  if (data === void 0) {
    var ctor = CACHED_CONSTRUCTORS.array[0];
    return ctor([]);
  } else if (typeof data === "number") {
    data = [data];
  }
  if (shape === void 0) {
    shape = [data.length];
  }
  var d = shape.length;
  if (stride === void 0) {
    stride = new Array(d);
    for (var i = d - 1, sz = 1; i >= 0; --i) {
      stride[i] = sz;
      sz *= shape[i];
    }
  }
  if (offset === void 0) {
    offset = 0;
    for (var i = 0; i < d; ++i) {
      if (stride[i] < 0) {
        offset -= (shape[i] - 1) * stride[i];
      }
    }
  }
  var dtype = arrayDType(data);
  var ctor_list = CACHED_CONSTRUCTORS[dtype];
  while (ctor_list.length <= d + 1) {
    ctor_list.push(compileConstructor(dtype, ctor_list.length - 1));
  }
  var ctor = ctor_list[d + 1];
  return ctor(data, shape, stride, offset);
}
var ndarray = wrappedNDArrayCtor;
var ndarray$1 = getDefaultExportFromCjs(ndarray);
var Martini = class {
  constructor(gridSize = 257) {
    __publicField(this, "gridSize");
    __publicField(this, "numTriangles");
    __publicField(this, "numParentTriangles");
    __publicField(this, "indices");
    __publicField(this, "coords");
    this.gridSize = gridSize;
    const tileSize = gridSize - 1;
    if (tileSize & (tileSize - 1))
      throw new Error(`Expected grid size to be 2^n+1, got ${gridSize}.`);
    this.numTriangles = tileSize * tileSize * 2 - 2;
    this.numParentTriangles = this.numTriangles - tileSize * tileSize;
    this.indices = new Uint32Array(this.gridSize * this.gridSize);
    this.coords = new Uint16Array(this.numTriangles * 4);
    for (let i = 0; i < this.numTriangles; i++) {
      let id = i + 2;
      let ax = 0,
        ay = 0,
        bx = 0,
        by = 0,
        cx = 0,
        cy = 0;
      if (id & 1) {
        bx = by = cx = tileSize;
      } else {
        ax = ay = cy = tileSize;
      }
      while ((id >>= 1) > 1) {
        const mx = (ax + bx) >> 1;
        const my = (ay + by) >> 1;
        if (id & 1) {
          bx = ax;
          by = ay;
          ax = cx;
          ay = cy;
        } else {
          ax = bx;
          ay = by;
          bx = cx;
          by = cy;
        }
        cx = mx;
        cy = my;
      }
      const k = i * 4;
      this.coords[k + 0] = ax;
      this.coords[k + 1] = ay;
      this.coords[k + 2] = bx;
      this.coords[k + 3] = by;
    }
  }
  createTile(terrain) {
    return new Tile(terrain, this);
  }
};
var Tile = class {
  constructor(terrain, martini2) {
    __publicField(this, "terrain");
    __publicField(this, "martini");
    __publicField(this, "errors");
    const size = martini2.gridSize;
    if (terrain.length !== size * size)
      throw new Error(
        `Expected terrain data of length ${
          size * size
        } (${size} x ${size}), got ${terrain.length}.`,
      );
    this.terrain = terrain;
    this.martini = martini2;
    this.errors = new Float32Array(terrain.length);
    this.update();
  }
  update() {
    const {
      numTriangles,
      numParentTriangles,
      coords,
      gridSize: size,
    } = this.martini;
    const { terrain, errors } = this;
    for (let i = numTriangles - 1; i >= 0; i--) {
      const k = i * 4;
      const ax = coords[k + 0];
      const ay = coords[k + 1];
      const bx = coords[k + 2];
      const by = coords[k + 3];
      const mx = (ax + bx) >> 1;
      const my = (ay + by) >> 1;
      const cx = mx + my - ay;
      const cy = my + ax - mx;
      const interpolatedHeight =
        (terrain[ay * size + ax] + terrain[by * size + bx]) / 2;
      const middleIndex = my * size + mx;
      const middleError = Math.abs(interpolatedHeight - terrain[middleIndex]);
      errors[middleIndex] = Math.max(errors[middleIndex], middleError);
      if (i < numParentTriangles) {
        const leftChildIndex = ((ay + cy) >> 1) * size + ((ax + cx) >> 1);
        const rightChildIndex = ((by + cy) >> 1) * size + ((bx + cx) >> 1);
        errors[middleIndex] = Math.max(
          errors[middleIndex],
          errors[leftChildIndex],
          errors[rightChildIndex],
        );
      }
    }
  }
  getMesh(maxError = 0, maxLength) {
    const { gridSize: size, indices } = this.martini;
    const { errors } = this;
    let numVertices = 0;
    let numTriangles = 0;
    const max = size - 1;
    const maxScale = maxLength || size;
    indices.fill(0);
    function countElements(ax, ay, bx, by, cx, cy) {
      const mx = (ax + bx) >> 1;
      const my = (ay + by) >> 1;
      const legLength = Math.abs(ax - cx) + Math.abs(ay - cy);
      if (
        (legLength > 1 && errors[my * size + mx] > maxError) ||
        legLength > maxScale
      ) {
        countElements(cx, cy, ax, ay, mx, my);
        countElements(bx, by, cx, cy, mx, my);
      } else {
        indices[ay * size + ax] = indices[ay * size + ax] || ++numVertices;
        indices[by * size + bx] = indices[by * size + bx] || ++numVertices;
        indices[cy * size + cx] = indices[cy * size + cx] || ++numVertices;
        numTriangles++;
      }
    }
    countElements(0, 0, max, max, max, 0);
    countElements(max, max, 0, 0, 0, max);
    const vertices = new Uint16Array(numVertices * 2);
    const triangles = new Uint32Array(numTriangles * 3);
    let triIndex = 0;
    function processTriangle(ax, ay, bx, by, cx, cy) {
      const mx = (ax + bx) >> 1;
      const my = (ay + by) >> 1;
      const legLength = Math.abs(ax - cx) + Math.abs(ay - cy);
      if (
        (legLength > 1 && errors[my * size + mx] > maxError) ||
        legLength > maxScale
      ) {
        processTriangle(cx, cy, ax, ay, mx, my);
        processTriangle(bx, by, cx, cy, mx, my);
      } else {
        const a = indices[ay * size + ax] - 1;
        const b = indices[by * size + bx] - 1;
        const c = indices[cy * size + cx] - 1;
        vertices[2 * a] = ax;
        vertices[2 * a + 1] = ay;
        vertices[2 * b] = bx;
        vertices[2 * b + 1] = by;
        vertices[2 * c] = cx;
        vertices[2 * c + 1] = cy;
        triangles[triIndex++] = a;
        triangles[triIndex++] = b;
        triangles[triIndex++] = c;
      }
    }
    processTriangle(0, 0, max, max, max, 0);
    processTriangle(max, max, 0, 0, 0, max);
    return { vertices, triangles };
  }
};
function mapboxTerrainToGrid(png, interval, offset) {
  const gridSize = png.shape[0] + 1;
  const terrain = new Float32Array(gridSize * gridSize);
  const tileSize = png.shape[0];
  interval = interval ?? 0.1;
  offset = offset ?? -1e4;
  for (let y = 0; y < tileSize; y++) {
    for (let x = 0; x < tileSize; x++) {
      const yc = y;
      const r = png.get(x, yc, 0);
      const g = png.get(x, yc, 1);
      const b = png.get(x, yc, 2);
      terrain[y * gridSize + x] =
        r * 256 * 256 * interval + g * 256 * interval + b * interval + offset;
    }
  }
  for (let x = 0; x < gridSize - 1; x++) {
    terrain[gridSize * (gridSize - 1) + x] =
      terrain[gridSize * (gridSize - 2) + x];
  }
  for (let y = 0; y < gridSize; y++) {
    terrain[gridSize * y + gridSize - 1] = terrain[gridSize * y + gridSize - 2];
  }
  return terrain;
}
function _emptyMesh(n) {
  n = Math.max(n, 2);
  const nTriangles = Math.pow(n - 1, 2) * 2;
  const nVertices = Math.pow(n, 2);
  const quantizedVertices = new Uint16Array(nVertices * 3);
  const indices = new Uint16Array(nTriangles * 3);
  const westIndices = [];
  const southIndices = [];
  const eastIndices = [];
  const northIndices = [];
  let tix = 0;
  for (let i = 0; i < nVertices; i++) {
    let rx = i % n;
    let ry = Math.floor(i / n);
    const ix = n * rx + ry;
    quantizedVertices[ix] = (rx * 32768) / (n - 1);
    quantizedVertices[nVertices + ix] = (ry * 32768) / (n - 1);
    quantizedVertices[2 * nVertices + ix] = 0;
    if (ry == 0) westIndices.push(ix);
    if (rx == 0) southIndices.push(ix);
    if (rx == n - 1) eastIndices.push(ix);
    if (ry == n - 1) northIndices.push(ix);
    const rix = i - ry * n;
    if (rix != n - 1) {
      indices[tix * 3] = i;
      indices[tix * 3 + 1] = i + n + 1;
      indices[tix * 3 + 2] = i + 1;
      tix++;
    }
    if (rix != 0) {
      indices[tix * 3] = i - 1;
      indices[tix * 3 + 1] = i + n - 1;
      indices[tix * 3 + 2] = i + n;
      tix++;
    }
  }
  return {
    minimumHeight: 0,
    maximumHeight: 0,
    quantizedVertices,
    indices,
    westIndices,
    southIndices,
    eastIndices,
    northIndices,
  };
}
var _meshCache = [];
function emptyMesh(n) {
  if (n in _meshCache) {
    return _meshCache[n];
  } else {
    const result = _emptyMesh(n);
    _meshCache[n] = result;
    return result;
  }
}
function createQuantizedMeshData(tile, mesh, tileSize) {
  const xvals = [];
  const yvals = [];
  const heightMeters = [];
  const northIndices = [];
  const southIndices = [];
  const eastIndices = [];
  const westIndices = [];
  let minimumHeight = Infinity;
  let maximumHeight = -Infinity;
  const scalar = 32768 / tileSize;
  for (let ix = 0; ix < mesh.vertices.length / 2; ix++) {
    const vertexIx = ix;
    const px = mesh.vertices[ix * 2];
    const py = mesh.vertices[ix * 2 + 1];
    const height = tile.terrain[py * (tileSize + 1) + px];
    if (height > maximumHeight) maximumHeight = height;
    if (height < minimumHeight) minimumHeight = height;
    heightMeters.push(height);
    if (py == 0) northIndices.push(vertexIx);
    if (py == tileSize) southIndices.push(vertexIx);
    if (px == 0) westIndices.push(vertexIx);
    if (px == tileSize) eastIndices.push(vertexIx);
    let xv = px * scalar;
    let yv = (tileSize - py) * scalar;
    xvals.push(xv);
    yvals.push(yv);
  }
  const heightRange = maximumHeight - minimumHeight;
  const heights = heightMeters.map((d) => {
    if (heightRange < 1) return 0;
    return (d - minimumHeight) * (32767 / heightRange);
  });
  const triangles = new Uint16Array(mesh.triangles);
  const quantizedVertices = new Uint16Array(
    //verts
    [...xvals, ...yvals, ...heights],
  );
  return {
    minimumHeight,
    maximumHeight,
    quantizedVertices,
    indices: triangles,
    westIndices,
    southIndices,
    eastIndices,
    northIndices,
  };
}
var martini;
function decodeTerrain(parameters) {
  const {
    imageData,
    tileSize = 256,
    errorLevel,
    interval,
    offset,
  } = parameters;
  const pixels = ndarray$1(
    new Uint8Array(imageData),
    [tileSize, tileSize, 4],
    [4, 4 * tileSize, 1],
    0,
  );
  martini ?? (martini = new Martini(tileSize + 1));
  const terrain = mapboxTerrainToGrid(pixels, interval, offset);
  const tile = martini.createTile(terrain);
  const mesh = tile.getMesh(errorLevel, parameters.maxLength);
  return createQuantizedMeshData(tile, mesh, tileSize);
}
var StretchedTilingScheme = class extends WebMercatorTilingScheme_default {
  tileXYToRectangle(x, y, level, res) {
    let result = super.tileXYToRectangle(x, y, level);
    if (y == 0) {
      result.north = Math.PI / 2;
    }
    if (y + 1 == Math.pow(2, level)) {
      result.south = -Math.PI / 2;
    }
    return result;
  }
};
var MartiniTerrainProvider = class {
  constructor(opts) {
    __publicField(this, "hasWaterMask", false);
    __publicField(this, "hasVertexNormals", false);
    __publicField(this, "credit", new Credit_default("Mapbox"));
    __publicField(this, "ready");
    __publicField(this, "readyPromise");
    __publicField(this, "errorEvent", new Event_default());
    __publicField(this, "tilingScheme");
    __publicField(this, "ellipsoid");
    __publicField(this, "workerFarm", null);
    __publicField(this, "inProgressWorkers", 0);
    __publicField(this, "levelOfDetailScalar");
    __publicField(this, "maxWorkers", 5);
    __publicField(this, "minError", 0.1);
    __publicField(this, "minZoomLevel");
    __publicField(this, "fillPoles", true);
    __publicField(this, "_errorAtMinZoom", 1e3);
    __publicField(this, "resource");
    __publicField(this, "interval");
    __publicField(this, "offset");
    __publicField(this, "RADIUS_SCALAR", 1);
    __publicField(this, "requestVertexNormals");
    __publicField(this, "requestWaterMask");
    __publicField(this, "availability");
    this.resource = new DefaultHeightmapResource({ url: opts.url });
    this.interval = opts.interval ?? 0.1;
    this.offset = opts.offset ?? -1e4;
    this.maxWorkers = opts.maxWorkers ?? 5;
    this.minZoomLevel = opts.minZoomLevel ?? 3;
    this.fillPoles = opts.fillPoles ?? true;
    this.levelOfDetailScalar = (opts.detailScalar ?? 4) + Math_default.EPSILON5;
    this.ready = true;
    this.readyPromise = Promise.resolve(true);
    this.minError = opts.minimumErrorLevel ?? 0.1;
    this.requestVertexNormals = opts.requestVertexNormals;
    this.requestWaterMask = opts.requestWaterMask;
    this.errorEvent.addEventListener(console.log, this);
    this.ellipsoid = opts.ellipsoid ?? Ellipsoid_default.WGS84;
    if (this.maxWorkers > 0) {
      this.workerFarm = new WorkerFarm();
    }
    let scheme = WebMercatorTilingScheme_default;
    if (this.fillPoles) {
      scheme = StretchedTilingScheme;
    }
    this.tilingScheme = new scheme({
      numberOfLevelZeroTilesX: 1,
      numberOfLevelZeroTilesY: 1,
      ellipsoid: this.ellipsoid,
    });
    this._errorAtMinZoom = this.errorAtZoom(this.minZoomLevel);
  }
  requestTileGeometry(x, y, z, request) {
    if (
      z < this.minZoomLevel ||
      this.scaledErrorForTile(x, y, z) > this._errorAtMinZoom
    ) {
      return Promise.resolve(this.emptyMesh(x, y, z));
    }
    if (this.inProgressWorkers > this.maxWorkers) return void 0;
    this.inProgressWorkers += 1;
    return this.processTile(x, y, z).finally(() => {
      this.inProgressWorkers -= 1;
    });
  }
  async processTile(x, y, z) {
    try {
      const { tileSize, getTilePixels } = this.resource;
      let px = await getTilePixels({ x, y, z });
      if (!px) throw Error(`no pixels at x: ${x}, y: ${y}, z: ${z}`);
      let pixelData = px.data;
      const tileRect = this.tilingScheme.tileXYToRectangle(x, y, z);
      const err = this.errorAtZoom(z);
      let maxLength = this.maxVertexDistance(tileRect);
      const params = {
        imageData: pixelData,
        maxLength,
        x,
        y,
        z,
        errorLevel: err,
        ellipsoidRadius: this.ellipsoid.maximumRadius,
        tileSize,
        interval: this.interval,
        offset: this.offset,
      };
      let res;
      if (this.workerFarm != null) {
        res = await this.workerFarm.scheduleTask(params, [pixelData.buffer]);
      } else {
        res = decodeTerrain(params);
      }
      pixelData = void 0;
      px = void 0;
      return this.createQuantizedMeshData(tileRect, err, res);
    } catch (err) {
      console.log(err);
      return this.emptyMesh(x, y, z);
    }
  }
  errorAtZoom(zoom) {
    return Math.max(
      this.getLevelMaximumGeometricError(zoom) / this.levelOfDetailScalar,
      this.minError,
    );
  }
  scaledErrorForTile(x, y, z) {
    const tileRect = this.tilingScheme.tileXYToRectangle(x, y, z);
    const center = Rectangle_default.center(tileRect);
    return this.errorAtZoom(z) / Math.pow(1 - Math.sin(center.latitude), 2);
  }
  maxVertexDistance(tileRect) {
    return Math.ceil(2 / tileRect.height);
  }
  emptyMesh(x, y, z) {
    const tileRect = this.tilingScheme.tileXYToRectangle(x, y, z);
    const center = Rectangle_default.center(tileRect);
    const latScalar = Math.min(Math.abs(Math.sin(center.latitude)), 0.995);
    let v = Math.max(
      Math.ceil((200 / (z + 1)) * Math.pow(1 - latScalar, 0.25)),
      4,
    );
    const output = emptyMesh(v);
    const err = this.errorAtZoom(z);
    return this.createQuantizedMeshData(tileRect, err, output);
  }
  createQuantizedMeshData(tileRect, errorLevel, workerOutput) {
    const {
      minimumHeight,
      maximumHeight,
      quantizedVertices,
      indices,
      westIndices,
      southIndices,
      eastIndices,
      northIndices,
    } = workerOutput;
    const err = errorLevel;
    const skirtHeight = err * 20;
    const center = Rectangle_default.center(tileRect);
    const halfAngle = tileRect.width / 2;
    const dr = Math.cos(halfAngle);
    let occlusionHeight = dr * this.ellipsoid.maximumRadius + maximumHeight;
    if (halfAngle > Math.PI / 4) {
      occlusionHeight = (1 + halfAngle) * this.ellipsoid.maximumRadius;
    }
    const occlusionPoint = new Cartographic_default(
      center.longitude,
      center.latitude,
      occlusionHeight,
      // Scaling factor of two just to be sure.
    );
    const horizonOcclusionPoint = this.ellipsoid.transformPositionToScaledSpace(
      Cartographic_default.toCartesian(occlusionPoint),
    );
    let orientedBoundingBox = OrientedBoundingBox_default.fromRectangle(
      tileRect,
      minimumHeight,
      maximumHeight,
      this.tilingScheme.ellipsoid,
    );
    let boundingSphere =
      BoundingSphere_default.fromOrientedBoundingBox(orientedBoundingBox);
    let result = new QuantizedMeshTerrainData_default({
      minimumHeight,
      maximumHeight,
      quantizedVertices,
      indices,
      boundingSphere,
      orientedBoundingBox,
      horizonOcclusionPoint,
      westIndices,
      southIndices,
      eastIndices,
      northIndices,
      westSkirtHeight: skirtHeight,
      southSkirtHeight: skirtHeight,
      eastSkirtHeight: skirtHeight,
      northSkirtHeight: skirtHeight,
      childTileMask: 15,
    });
    return result;
  }
  getLevelMaximumGeometricError(level) {
    const levelZeroMaximumGeometricError =
      TerrainProvider_default.getEstimatedLevelZeroGeometricErrorForAHeightmap(
        this.tilingScheme.ellipsoid,
        65,
        this.tilingScheme.getNumberOfXTilesAtLevel(0),
      );
    const scalar = this.resource.tileSize / 256;
    return levelZeroMaximumGeometricError / scalar / (1 << level);
  }
  getTileDataAvailable(x, y, z) {
    return this.resource.getTileDataAvailable({ x, y, z });
  }
  loadTileDataAvailability(x, y, z) {
    return void 0;
  }
};
export {
  DefaultHeightmapResource,
  MartiniTerrainProvider,
  MartiniTerrainProvider as default,
};
/*! Bundled license information:

@zjugis/cesium-martini/dist/es/index.js:
  (*!
   * Determine if an object is a Buffer
   *
   * @author   Feross Aboukhadijeh <https://feross.org>
   * @license  MIT
   *)
*/
//# sourceMappingURL=@zjugis_cesium-martini.js.map

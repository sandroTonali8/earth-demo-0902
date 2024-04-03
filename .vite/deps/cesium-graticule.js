import {
  Cartesian2_default,
  Cartesian3_default,
  Cartographic_default,
  Color_default,
  HorizontalOrigin_default,
  LabelCollection_default,
  LabelStyle_default,
  Material_default,
  Math_default,
  NearFarScalar_default,
  PolylineCollection_default,
  Rectangle_default,
  VerticalOrigin_default,
} from "./chunk-66CJD4J4.js";

import "./chunk-HX3QKG6S.js";
import "./chunk-4S6EBNRA.js";
import "./chunk-2LSFTFF7.js";

// node_modules/cesium-graticule/lib/index.modern.js
function p() {
  return (
    (p =
      Object.assign ||
      function (t) {
        for (var e = 1; e < arguments.length; e++) {
          var i = arguments[e];
          for (var s in i)
            Object.prototype.hasOwnProperty.call(i, s) && (t[s] = i[s]);
        }
        return t;
      }),
    p.apply(this, arguments)
  );
}
var v = 0;
function f(t) {
  return "__private_" + v++ + "_" + t;
}
function w(t, e) {
  if (!Object.prototype.hasOwnProperty.call(t, e))
    throw new TypeError("attempted to use private field on non-instance");
  return t;
}
var b = [675e-5, 0.0125, 0.025, 0.05, 0.1, 0.2, 0.5, 1, 2, 5, 10].map(
  Math_default.toRadians,
);
function g(t) {
  return t < 0.01 ? 3 : t < 0.1 ? 2 : t < 1 ? 1 : 0;
}
function m(t, e) {
  const i = Math.abs(t),
    s = ~~i,
    r = Math.round(600 * (i - s)) / 10,
    o = ~~r,
    n = (60 * (r - o)).toFixed(0);
  let a = "";
  return (
    (o || "0" !== n) && (a += o + "'"),
    "0" !== n && (a += n + '"'),
    `${s}°${a.padStart(2, "0")}${e ? (t >= 0 ? "N" : "S") : t >= 0 ? "E" : "W"}`
  );
}
var y = f("viewer");
var O = f("color");
var P = f("meridiansColor");
var E = f("scene");
var j = f("labels");
var C = f("polylines");
var M = f("ellipsoid");
var A = f("currentExtent");
var L = f("visible");
var T = f("lastRefresh");
var W = f("debounce");
var I = f("gridCount");
var k = f("granularity");
var x = f("destoryed");
var R = f("labelOptions");
var H = f("meridians");
var D = f("getExtentView");
var _ = f("getScreenViewRange");
var N = f("screenCenterPosition");
var F = f("makeLabel");
var V = f("updateLabelPositions");
var q = f("drawGrid");
var z = f("render");
var B = class {
  constructor(o, n = {}) {
    var a, h, l;
    if (
      (Object.defineProperty(this, q, { value: K }),
      Object.defineProperty(this, V, { value: G }),
      Object.defineProperty(this, F, { value: X }),
      Object.defineProperty(this, N, { value: $ }),
      Object.defineProperty(this, _, { value: U }),
      Object.defineProperty(this, D, { value: S }),
      Object.defineProperty(this, y, { writable: true, value: void 0 }),
      Object.defineProperty(this, O, { writable: true, value: void 0 }),
      Object.defineProperty(this, P, { writable: true, value: void 0 }),
      Object.defineProperty(this, E, { writable: true, value: void 0 }),
      Object.defineProperty(this, j, { writable: true, value: void 0 }),
      Object.defineProperty(this, C, { writable: true, value: void 0 }),
      Object.defineProperty(this, M, { writable: true, value: void 0 }),
      Object.defineProperty(this, A, { writable: true, value: void 0 }),
      Object.defineProperty(this, L, { writable: true, value: void 0 }),
      Object.defineProperty(this, T, { writable: true, value: void 0 }),
      Object.defineProperty(this, W, { writable: true, value: 500 }),
      Object.defineProperty(this, I, { writable: true, value: void 0 }),
      Object.defineProperty(this, k, {
        writable: true,
        value: Math_default.toRadians(3),
      }),
      Object.defineProperty(this, x, { writable: true, value: false }),
      Object.defineProperty(this, R, { writable: true, value: void 0 }),
      Object.defineProperty(this, H, { writable: true, value: void 0 }),
      Object.defineProperty(this, z, {
        writable: true,
        value: () => {
          let t = w(this, T)[T];
          if (/* @__PURE__ */ new Date().getTime() - t < w(this, W)[W]) return;
          w(this, V)[V]();
          let e = w(this, D)[D](),
            i = true;
          if (w(this, A)[A]) {
            let t2 = Math.abs(e.west - w(this, A)[A].west),
              s = Math.abs(e.south - w(this, A)[A].south),
              r = Math.abs(e.east - w(this, A)[A].east),
              o2 = Math.abs(e.north - w(this, A)[A].north),
              n2 = 1e-4;
            t2 < n2 && s < n2 && r < n2 && o2 < n2 && (i = false);
          }
          (!i && w(this, j)[j].length) ||
            ((w(this, A)[A] = e), w(this, q)[q](e));
        },
      }),
      !o)
    )
      throw new Error("undefined viewer");
    (w(this, y)[y] = o),
      (w(this, E)[E] = o.scene),
      (w(this, O)[O] =
        null != (a = n.color) ? a : Color_default.WHITE.withAlpha(0.5)),
      (w(this, P)[P] =
        null != (h = n.meridiansColor) ? h : Color_default.YELLOW),
      (w(this, I)[I] = n.gridCount || 15),
      (w(this, H)[H] = null == (l = n.meridians) || l),
      (w(this, R)[R] = p(
        {
          font: "bold 1rem Arial",
          fillColor: Color_default.WHITE,
          outlineColor: Color_default.BLACK,
          outlineWidth: 4,
          style: LabelStyle_default.FILL_AND_OUTLINE,
        },
        n.labelOptions,
      )),
      (w(this, j)[j] = new LabelCollection_default()),
      o.scene.primitives.add(w(this, j)[j]),
      (w(this, C)[C] = new PolylineCollection_default()),
      o.scene.primitives.add(w(this, C)[C]),
      (w(this, M)[M] = o.scene.globe.ellipsoid),
      (w(this, T)[T] = 0),
      this.show(),
      (w(this, L)[L] = true);
  }
  get visible() {
    return w(this, L)[L];
  }
  set visible(t) {
    w(this, L)[L] !== t && (false === t ? this.hide() : this.show());
  }
  get isDestroyed() {
    return w(this, x)[x];
  }
  show() {
    (w(this, y)[y].camera.percentageChanged = 0.01),
      w(this, y)[y].scene.camera.changed.addEventListener(w(this, z)[z]),
      w(this, y)[y].container.addEventListener("resize", w(this, z)[z]),
      w(this, z)[z](),
      (w(this, L)[L] = true),
      w(this, E)[E].requestRender();
  }
  hide() {
    w(this, y)[y].isDestroyed() ||
      (w(this, C)[C].removeAll(),
      w(this, j)[j].removeAll(),
      w(this, y)[y].scene.camera.changed.removeEventListener(w(this, z)[z]),
      w(this, y)[y].container.removeEventListener("resize", w(this, z)[z]),
      (w(this, L)[L] = false),
      w(this, E)[E].requestRender());
  }
  destory() {
    this.hide(),
      (w(this, x)[x] = true),
      (this.show = void 0),
      (this.hide = void 0);
  }
};
function S() {
  const t = w(this, E)[E].camera,
    e = w(this, E)[E].canvas,
    i = [
      t.pickEllipsoid(new Cartesian2_default(0, 0), w(this, M)[M]),
      t.pickEllipsoid(new Cartesian2_default(e.clientWidth, 0), w(this, M)[M]),
      t.pickEllipsoid(new Cartesian2_default(0, e.clientHeight), w(this, M)[M]),
      t.pickEllipsoid(
        new Cartesian2_default(e.clientWidth, e.clientHeight),
        w(this, M)[M],
      ),
    ];
  for (let t2 = 0; t2 < 4; t2++)
    if (void 0 === i[t2]) return Rectangle_default.MAX_VALUE;
  return Rectangle_default.fromCartographicArray(
    w(this, M)[M].cartesianArrayToCartographicArray(i),
  );
}
function U() {
  const t = w(this, E)[E].camera,
    e = w(this, E)[E].canvas;
  let i = 40;
  t.positionCartographic.height < 36e3 && (i = 60);
  const s = {
    north: t.pickEllipsoid(
      new Cartesian2_default(e.clientWidth / 2, 20),
      w(this, M)[M],
    ),
    south: t.pickEllipsoid(
      new Cartesian2_default(e.clientWidth / 2, e.clientHeight - 20),
      w(this, M)[M],
    ),
    west: t.pickEllipsoid(
      new Cartesian2_default(i, e.clientHeight / 2),
      w(this, M)[M],
    ),
    east: t.pickEllipsoid(
      new Cartesian2_default(e.clientWidth - i, e.clientHeight / 2),
      w(this, M)[M],
    ),
  };
  return {
    north: s.north
      ? Cartographic_default.fromCartesian(s.north).latitude
      : void 0,
    south: s.south
      ? Cartographic_default.fromCartesian(s.south).latitude
      : void 0,
    west: s.west
      ? Cartographic_default.fromCartesian(s.west).longitude
      : void 0,
    east: s.east
      ? Cartographic_default.fromCartesian(s.east).longitude
      : void 0,
  };
}
function $() {
  let t = w(this, E)[E].canvas,
    e = new Cartesian2_default(
      Math.round(t.clientWidth / 2),
      Math.round(t.clientHeight / 2),
    ),
    i = w(this, E)[E].camera.pickEllipsoid(e);
  return i || (i = Cartesian3_default.fromDegrees(0, 0, 0)), i;
}
function X(t, e, i, s) {
  w(this, H)[H] &&
    ("0°00N" === i && (i = "Equator"),
    "0°00E" === i && (i = "Prime Meridian"),
    ("180°00W" !== i && "180°00E" !== i) || (i = "Antimeridian"));
  const r = w(this, _)[_](),
    n = Cartographic_default.fromCartesian(w(this, N)[N]()),
    l = new Cartographic_default(t, e),
    v2 = (t2, e2, s2) => {
      const r2 = w(this, M)[M].cartographicToCartesian(t2),
        n2 = w(this, j)[j].add(
          p(
            {
              position: r2,
              text: i,
              pixelOffset: new Cartesian2_default(e2 ? 0 : 4, e2 ? -6 : 0),
              eyeOffset: Cartesian3_default.ZERO,
              horizontalOrigin: HorizontalOrigin_default.CENTER,
              verticalOrigin: e2
                ? VerticalOrigin_default.BOTTOM
                : VerticalOrigin_default.TOP,
              scaleByDistance: new NearFarScalar_default(1, 0.85, 8e6, 0.75),
            },
            w(this, R)[R],
          ),
        );
      return (n2.isLat = e2), (n2.pos = s2), n2;
    };
  s
    ? void 0 === r.east && void 0 === r.west
      ? ((l.longitude = n.longitude), v2(l, s, "center"))
      : ["east", "west"].map((t2) => {
          r[t2] && ((l.longitude = r[t2]), v2(l, s, t2));
        })
    : void 0 === r.south && void 0 === r.north
      ? ((l.latitude = n.latitude), v2(l, s, "center"))
      : ["south", "north"].map((t2) => {
          r[t2] && ((l.latitude = r[t2]), v2(l, s, t2));
        });
}
function G() {
  const t = w(this, _)[_](),
    e = Cartographic_default.fromCartesian(w(this, N)[N]()),
    i = w(this, j)[j].length;
  for (let s = 0; s < i; ++s) {
    const i2 = w(this, j)[j].get(s),
      r = Cartographic_default.fromCartesian(i2.position);
    i2.isLat
      ? (r.longitude = t[i2.pos] ? t[i2.pos] : e.longitude)
      : (r.latitude = t[i2.pos] ? t[i2.pos] : e.latitude),
      (i2.position = w(this, M)[M].cartographicToCartesian(r));
  }
}
function K(i) {
  i || (i = w(this, D)[D]());
  const { MAX_VALUE: s } = Rectangle_default,
    r = Cartographic_default.fromCartesian(w(this, N)[N]());
  let o,
    { east: h, west: d, south: c, north: u } = i;
  r.longitude > h && r.longitude < d && h < d && ([h, d] = [d, h]),
    d < h &&
      ((r.longitude > h && r.longitude > d) ||
        (r.longitude < h && r.longitude < d)) &&
      ([h, d] = [d, h]),
    h < d && (o = s.east + Math.abs(-s.east - h)),
    w(this, C)[C].removeAll(),
    w(this, j)[j].removeAll();
  let p2,
    v2 = b[0],
    f2 = b[0];
  for (p2 = 0; p2 < b.length && v2 < (u - c) / w(this, I)[I]; p2++) v2 = b[p2];
  for (
    p2 = 0;
    p2 < b.length && f2 < ((void 0 === o ? h : o) - d) / w(this, I)[I];
    p2++
  )
    f2 = b[p2];
  r.latitude > Math_default.toRadians(75) ||
    r.latitude < Math_default.toRadians(-75) ||
    (f2 !== v2 && (f2 = v2 = Math.min(v2, f2)));
  let y2,
    E2,
    A2 = ~~(d / f2) * f2,
    L2 = ~~(h / f2) * f2,
    T2 = ~~(c / v2) * v2,
    W2 = ~~(u / v2) * v2;
  (A2 = Math.max(A2 - 2 * f2, -Math.PI)),
    (L2 = Math.min(L2 + 2 * f2, Math.PI)),
    (T2 = Math.max(T2 - 2 * v2, -Math.PI / 2)),
    (W2 = Math.min(W2 + 2 * v2, Math.PI / 2));
  const x2 = (t, e) => ({
      positions: t,
      width: 0.5,
      material: Material_default.fromType("Color", { color: e }),
    }),
    R2 = T2 + ~~((W2 - T2) / v2 / 2) * v2;
  let _2 = void 0 === o ? L2 : o,
    V2 = 0;
  for (let e = A2; e < _2 - f2; e += f2) {
    (E2 = L2 > s.east ? h - (e - s.east) : e),
      (E2 = ((E2 + Math_default.PI) % (2 * Math_default.PI)) - Math_default.PI);
    const i2 = [];
    for (y2 = T2; y2 < W2; y2 += w(this, k)[k])
      i2.push(new Cartographic_default(E2, y2));
    i2.push(new Cartographic_default(E2, W2));
    const r2 = m(+Math_default.toDegrees(E2).toFixed(g(f2)), false),
      o2 =
        ("0°00E" !== r2 && "180°00W" !== r2 && "180°00E" !== r2) ||
        !w(this, H)[H]
          ? w(this, O)[O]
          : w(this, P)[P];
    r2 &&
      (w(this, C)[C].add(
        x2(w(this, M)[M].cartographicArrayToCartesianArray(i2), o2),
      ),
      V2 % 2 && w(this, F)[F](E2, R2, r2, false),
      V2++);
  }
  const q2 = A2 + ~~((_2 - A2) / f2 / 2) * f2;
  let z2 = 0;
  for (y2 = T2; y2 < W2; y2 += v2) {
    const i2 = [];
    for (E2 = A2; E2 < _2; E2 += w(this, k)[k])
      i2.push(new Cartographic_default(E2, y2));
    i2.push(new Cartographic_default(L2, y2));
    const s2 = m(+Math_default.toDegrees(y2).toFixed(g(v2)), true),
      r2 =
        "0°00N" === s2 && w(this, H)[H]
          ? w(this, P)[P]
          : Color_default.WHITE.withAlpha(0.5);
    w(this, C)[C].add(
      x2(w(this, M)[M].cartographicArrayToCartesianArray(i2), r2),
    ),
      z2 % 2 && w(this, F)[F](q2, y2, s2, true),
      z2++;
  }
}
export { B as default };
//# sourceMappingURL=cesium-graticule.js.map

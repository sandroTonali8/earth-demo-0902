import {
  drag_default,
  linear2 as linear,
  partition_default,
  pointer_default,
  select_default,
  stratify_default,
  zoom_default,
} from "./chunk-ORU4DOWP.js";

import "./chunk-FJPVTBNN.js";
import "./chunk-2LSFTFF7.js";

// node_modules/@zjugis/geo-timeline/dist/index.modern.js
function n() {
  return (
    (n = Object.assign
      ? Object.assign.bind()
      : function (t) {
          for (var i = 1; i < arguments.length; i++) {
            var e = arguments[i];
            for (var a in e)
              Object.prototype.hasOwnProperty.call(e, a) && (t[a] = e[a]);
          }
          return t;
        }),
    n.apply(this, arguments)
  );
}
function h(t, i) {
  const e = (
    h.canvas || (h.canvas = document.createElement("canvas"))
  ).getContext("2d");
  return (e.font = i), e.measureText(t).width;
}
function l(t, i) {
  return i ? t.transition().duration(i) : t;
}
var d = {
  height: 70,
  fontSize: 16,
  fontFamily: "sans-serif",
  margin: { top: 0, right: 0, bottom: 0, left: 0 },
  padding: { top: 0, right: 0, bottom: 0, left: 0 },
  time: 0,
  transition: 450,
  intervalSum: (t) => (t.leaf ? 1 : 0),
  maxZoom: 10,
};
var c = class {
  constructor(a, s, r = {}) {
    var o;
    (this.font = void 0),
      (this.maxLevel = void 0),
      (this.svg = void 0),
      (this.intervals = void 0),
      (this.hierarchicalData = void 0),
      (this.root = void 0),
      (this.options = void 0),
      (this._width = void 0),
      (this._height = void 0),
      (this._time = void 0),
      (this._timeLength = void 0),
      (this._scaleRadio = void 0),
      (this._scaleVal = void 0),
      (this._level = void 0),
      (this._startTime = void 0),
      (this._endTime = void 0),
      (this._handle = void 0),
      (this._zoomedScale = void 0),
      (this._onChange = void 0),
      (this._onAfterChange = void 0),
      (this._ready = void 0),
      (this._xAxis = void 0),
      (this._cellGroup = void 0),
      (this._heightScale = void 0),
      (this._zoomWidth = void 0),
      (this._minZoom = void 0),
      (this._maxZoom = void 0),
      (this._zoomHeight = void 0),
      (this._zoom = void 0),
      (this._interval = void 0),
      (this._cell = void 0),
      (this._rect = void 0),
      (this._text = void 0),
      (this._ticks = void 0),
      (this._margin = void 0),
      (this._padding = void 0),
      (this.transition = void 0),
      (this._forceTrans = void 0);
    const h2 = select_default(a);
    if (!h2.node()) throw Error("Invalid selecor!");
    if (null == s || !s.length) throw Error("Empty intervals!");
    const l2 = +h2.style("width").split("px")[0],
      c2 = n(
        {},
        d,
        {
          margin: n({}, d.margin, r.margin),
          padding: n({}, d.padding, r.padding),
          width: isNaN(l2) ? 1e3 : l2,
        },
        r,
      ),
      {
        width: _2,
        height: g2,
        margin: m,
        padding: p,
        intervalSum: v,
        onChange: x,
        onAfterChange: u,
        time: f,
        transition: y,
      } = c2;
    (this._width = _2),
      (this._height = g2),
      (this._margin = m),
      (this._padding = p),
      (this._heightScale = g2 / d.height),
      (this._zoomWidth = _2 - m.left - m.right),
      (this._zoomHeight = g2 - m.top - m.bottom),
      (this.transition = y),
      (this._onChange = x),
      (this._onAfterChange = u),
      (this._time = f),
      (this.font = `${c2.fontSize}px ${c2.fontFamily}`),
      (this._minZoom = c2.minZoom =
        null != (o = c2.minZoom)
          ? o
          : this._zoomWidth / (this._zoomWidth + p.right + p.left)),
      (this._maxZoom = c2.maxZoom),
      (this.intervals = s),
      (this.options = c2),
      (this.hierarchicalData = stratify_default()(s)
        .sum(v)
        .sort((t, i) => i.data.start - t.data.start)),
      (this.maxLevel = this.hierarchicalData.height),
      (this.root = partition_default()
        .size([_2, (g2 - c2.margin.bottom) * this.maxLevel])
        .padding(0)(this.hierarchicalData)),
      this.root.each((t) => {
        (t.target = { x0: t.x0, x1: t.x1 }), (t.visible = 1 === t.data.level);
      }),
      (this._startTime = this.root.data.start),
      (this._endTime = this.root.data.end),
      (this._timeLength = Math.abs(this._startTime - this._endTime)),
      (this._scaleRadio = this._width / (this.root.x1 - this.root.x0)),
      (this._scaleVal = this._getScaleXByTime(f)),
      (this.svg = h2
        .append("svg")
        .attr("viewBox", [0, 0, _2, g2])
        .style("font", this.font)
        .style("overflow", "hidden")),
      (this._ready = false),
      this._init();
  }
  get time() {
    return this._time;
  }
  set time(t) {
    this._setTime(t) && (this._time = +t);
  }
  get level() {
    return this._level;
  }
  set level(t) {
    let i = +t;
    t < this._minZoom && (i = this._minZoom),
      t > this._maxZoom && (i = this._maxZoom),
      this._zoom.scaleTo(this.svg, i, [this._zoomedScale(this._scaleVal), 0]);
  }
  get ready() {
    return this._ready;
  }
  _init() {
    const t = this,
      { width: i, height: e, margin: n2, padding: h2 } = t.options,
      l2 = t.svg;
    (t._cellGroup = l2
      .append("g")
      .attr("id", "cells")
      .attr("transform", `translate(0, ${n2.top})`)),
      (t._cell = t._cellGroup
        .selectAll("g")
        .data(t.root.descendants())
        .join("g")),
      (t._rect = t._drawRect(t._cell)),
      (t._xAxis = linear()
        .domain([t._endTime, t._startTime])
        .range([n2.left - h2.left, i - n2.right + h2.right])),
      (t._zoomedScale = t._xAxis.copy()),
      (t._text = t._drawText(t._cell)),
      (t._ticks = t._addTicks(t._cell)),
      (t._handle = t._drawHandle(l2)),
      t._handle.call(
        drag_default()
          .on("drag", function (i2) {
            t._changeHandlePos(
              t._zoomedScale,
              t._handle,
              t._zoomedScale(t._scaleVal) + i2.dx,
            ),
              t._handle.attr("cursor", "grabbing");
          })
          .on("end", () => {
            t._handle.attr("cursor", "grab"),
              clearInterval(t._interval),
              t._dispatchFunc(t._onAfterChange);
          }),
      );
    const d2 = [
        [n2.left, n2.top],
        [i - n2.right, e - n2.top],
      ],
      c2 = [t._minZoom, t._maxZoom],
      _2 = [
        [t.root.x0, 0],
        [t.root.x1, 0],
      ];
    (t._zoom = zoom_default()
      .extent(d2)
      .scaleExtent(c2)
      .translateExtent(_2)
      .on("zoom", function (i2) {
        const e2 = i2.transform;
        e2.k === t._level && t._cellGroup.attr("cursor", "grabbing"),
          t._transform(e2);
      })
      .on("end", () => {
        t._cellGroup.attr("cursor", "default");
      })),
      l2.call(t._zoom),
      l2.call(t._zoom.scaleBy, t._scaleRadio).on("click", function (i2) {
        const e2 = pointer_default(i2)[0];
        t._changeHandlePos(t._zoomedScale, t._handle, e2),
          t._dispatchFunc(t._onAfterChange);
      }),
      (this._ready = true);
  }
  _dispatchFunc(t) {
    t && this._ready && t(this._time, this._level);
  }
  _drawHandle(t) {
    const i = t.append("g").attr("cursor", "grab");
    function e(t2) {
      i.append("rect")
        .attr("fill", "#515151")
        .attr("width", 3)
        .attr("height", 16)
        .attr("x", t2)
        .attr("y", 21);
    }
    return (
      i
        .append("path")
        .attr("fill", "#ccc")
        .attr("fill-opacity", 0.85)
        .attr("stroke", "#333")
        .attr("stroke-width", "1px")
        .attr(
          "d",
          "M0 0 l 15 20 v 18 q 0 5 -5 5 h -20 q -5 0 -5 -5 v -18 l 15 -20",
        ),
      e(-7.5),
      e(-1.5),
      e(4.5),
      i
    );
  }
  _drawRect(t) {
    return t
      .append("rect")
      .attr("height", this._zoomHeight)
      .attr("fill", (t2) => t2.data.color);
  }
  _drawText(t) {
    return t
      .append("text")
      .style("user-select", "none")
      .attr("pointer-events", "none")
      .attr("y", this._zoomHeight / 2)
      .attr("fill", (t2) => {
        var i;
        return null != (i = t2.data.textColor) ? i : "black";
      })
      .attr("opacity", 0.8)
      .attr("text-anchor", "middle")
      .attr("dominant-baseline", "middle");
  }
  _addTicks(t) {
    const i = t.append("g").attr("id", "tick"),
      e = 0.8 * (this._zoomHeight - this.options.fontSize);
    return (
      i
        .append("line")
        .attr("stroke", "#555")
        .attr("stroke-width", 1)
        .attr("x1", 0)
        .attr("y1", 0)
        .attr("x2", 0)
        .attr("y2", e),
      i
        .append("text")
        .attr("x", 0)
        .attr("y", e + this.options.fontSize)
        .attr("font-size", (t2) => 1 - 0.05 * t2.data.level + "em")
        .text((t2) => t2.data.start + "ma")
        .attr("text-anchor", (t2) =>
          t2.data.start === this._startTime ? "start" : "middle",
        )
        .clone(true)
        .lower()
        .attr("stroke-linejoin", "round")
        .attr("stroke-width", 1)
        .attr("stroke", "white"),
      i
    );
  }
  _transform(t) {
    const { x: i } = t,
      e = +t.k.toFixed(6),
      a =
        this._ready &&
        ((this._level !== e && e > this._minZoom && e < this._maxZoom) ||
          this._forceTrans)
          ? this.transition
          : 0;
    if (this._level !== e) {
      const t2 = e * this._scaleRadio;
      this.root.each((i2) => {
        var a2, s;
        i2.target = { x0: i2.x0 * t2, x1: i2.x1 * t2 };
        const r = null != (a2 = i2.data.level) ? a2 : 0;
        i2.visible =
          r === ~~e ||
          (0 === (null != (s = i2.children) ? s : []).length && r < e);
      }),
        l(this._rect, a)
          .attr("width", (t3) => t3.target.x1 - t3.target.x0)
          .attr("x", (t3) => t3.target.x0),
        l(this._text, a)
          .attr("fill-opacity", (t3) =>
            t3.target.x1 - t3.target.x0 > 14 ? 1 : 0,
          )
          .attr("x", (t3) => {
            const i2 = t3.target.x0 + (t3.target.x1 - t3.target.x0) / 2;
            return Number.isNaN(i2) ? 0 : i2;
          })
          .text((t3) => {
            const i2 = Math.abs(t3.target.x1 - t3.target.x0),
              e2 = h(t3.data.name, this.font),
              a2 = t3.data.abbr || t3.data.name.charAt(0);
            return i2 - 10 < e2 ? a2 : t3.data.name;
          }),
        l(this._ticks, a)
          .attr("transform", (t3) => `translate(${t3.target.x0}, 0)`)
          .attr("opacity", (t3) => {
            const i2 = t3.data.start + "ma";
            return Math.abs(t3.target.x1 - t3.target.x0) <
              h(i2, this.font) * (1 - 0.05 * t3.data.level)
              ? 0
              : 1;
          }),
        l(this._cell, a).style("opacity", (t3) => (t3.visible ? 1 : 0)),
        (this._level = e),
        this._dispatchFunc(this._onChange),
        this._dispatchFunc(this._onAfterChange);
    }
    return (
      l(this._cellGroup, a).attr(
        "transform",
        `translate(${i}, ${this._margin.top})`,
      ),
      (this._zoomedScale = t.rescaleX(this._xAxis)),
      this._changeHandlePos(
        this._zoomedScale,
        this._handle,
        this._zoomedScale(this._scaleVal),
        a,
      ),
      true
    );
  }
  _getScaleXByTime(t) {
    const i = this.root.find(
      (i2) => i2.visible && i2.data.start >= t && i2.data.end <= t,
    );
    return (
      ((i.target.x0 +
        ((i.target.x1 - i.target.x0) * (i.data.start - t)) /
          (i.data.start - i.data.end)) /
        (this.root.target.x1 - this.root.target.x0)) *
      this._timeLength
    );
  }
  _setTime(t) {
    const i = Math.min(this._endTime, this._startTime),
      e = Math.max(this._endTime, this._startTime);
    if (t < i || t > e) throw Error(`Time value out of range: [${i}, ${e}]`);
    const a = this._getScaleXByTime(t),
      s = this._zoomedScale(a),
      r = this._changeHandlePos(
        this._zoomedScale,
        this._handle,
        s,
        this.transition,
      );
    return (
      (this._forceTrans = true),
      this._zoom.translateTo(this.svg, (a / this._timeLength) * this._width, 0),
      (this._forceTrans = false),
      r
    );
  }
  _changeHandlePos(t, i, e, a) {
    let s = t.invert(e);
    s < 0 && (s = 0),
      s > this._timeLength && (s = this._timeLength),
      l(i, a).attr(
        "transform",
        `translate(${e}, ${this._margin.top}), scale(${this._heightScale})`,
      ),
      (this._scaleVal = s);
    const r = (s * this._width) / this._timeLength,
      o = this.root.find((t2) => t2.visible && t2.x0 <= r && t2.x1 >= r),
      n2 = +(
        o.data.start -
        ((o.data.start - o.data.end) * (r - o.x0)) / (o.x1 - o.x0)
      ).toFixed(6);
    return (
      n2 !== this._time &&
        ((this._time = n2), this._dispatchFunc(this._onChange)),
      true
    );
  }
};
var _ = {
  height: 400,
  fontSize: 12,
  fontFamily: "sans-serif",
  margin: { top: 0, right: 0, bottom: 0, left: 0 },
  padding: { top: 0, right: 0, bottom: 0, left: 0 },
  transition: 450,
  intervalSum: (t) => (t.leaf ? t.start - t.end : 0),
  simplify: false,
  neighborWidth: 100,
  tickLength: 15,
  unit: "",
};
var g = class {
  constructor(a, s, r = {}) {
    (this.font = void 0),
      (this.svg = void 0),
      (this.intervals = void 0),
      (this.hierarchicalData = void 0),
      (this.root = void 0),
      (this.options = void 0),
      (this._onChange = void 0),
      (this._ready = void 0),
      (this._cellGroup = void 0),
      (this._cell = void 0),
      (this._rect = void 0),
      (this._text = void 0),
      (this.transition = void 0),
      (this._simplify = void 0),
      (this._focus = void 0),
      (this._sequence = void 0),
      (this._neighborWidth = void 0),
      (this._tickLength = void 0),
      (this._ticksGroup = void 0),
      (this._clicked = (t, i) => {
        var e;
        const a2 =
          i === this._focus && null != (e = null == i ? void 0 : i.parent)
            ? e
            : i;
        this._focus = a2;
        const s2 = a2.ancestors().slice(1),
          r2 = this._ready ? this.transition : 0,
          o2 = a2.data.start === this.root.data.start ? 0 : this._neighborWidth,
          n2 =
            this.options.width -
            (a2.data.end === this.root.data.end ? 0 : this._neighborWidth) -
            o2,
          d3 = a2.x1 - a2.x0;
        var c3, _2;
        this.root.each((t2) => {
          (t2.target = {
            x0: o2 + ((t2.x0 - a2.x0) / d3) * n2,
            x1: o2 + ((t2.x1 - a2.x0) / d3) * n2,
            y0: t2.y0,
            y1: t2.y1,
          }),
            this._simplify &&
              (t2.visible =
                [a2.depth, a2.depth + 1].includes(t2.depth) ||
                (!a2.children && t2.depth === a2.depth - 1));
        }),
          l(this._rect, r2)
            .attr("x", (t2) => t2.target.x0)
            .attr("width", (t2) => t2.target.x1 - t2.target.x0)
            .attr("height", (t2) => (t2.visible ? t2.y1 - t2.y0 : 0))
            .attr("stroke", "white")
            .attr("stroke-width", 1),
          l(this._text, r2)
            .attr("fill-opacity", (t2) =>
              s2.includes(t2) ? 1 : +(t2.target.x1 - t2.target.x0 > 14),
            )
            .attr("x", (t2) => {
              if (s2.includes(t2))
                return a2.target.x0 + (a2.target.x1 - a2.target.x0) / 2;
              const i2 = t2.target.x0 + (t2.target.x1 - t2.target.x0) / 2;
              return Number.isNaN(i2) ? 0 : i2;
            })
            .attr("y", (t2) => (t2.y1 - t2.y0) / 2)
            .attr("opacity", (t2) => (t2.visible ? 1 : 0))
            .attr("font-size", (t2) =>
              t2.id === a2.id
                ? this.options.fontSize + 6
                : this.options.fontSize,
            )
            .attr("font-weight", (t2) => (t2.id === a2.id ? "bold" : 500))
            .text((t2) => {
              const i2 = Math.abs(t2.target.x1 - t2.target.x0),
                e2 = h(t2.data.name, this.font),
                a3 = t2.data.abbr || t2.data.name.charAt(0);
              return i2 - 8 < e2 ? a3 : t2.data.name;
            }),
          this._ticksGroup.call((t2) =>
            this._addTicks(t2, this._makeTicksData(a2)),
          ),
          this._simplify &&
            (l(this._cell, r2).style("opacity", (t2) => (t2.visible ? 1 : 0)),
            l(this._cellGroup, r2).attr(
              "transform",
              `translate(0, ${
                this._focus.children
                  ? -this._focus.target.y0
                  : -(null !=
                    (c3 = null == (_2 = this._focus.parent) ? void 0 : _2.y0)
                      ? c3
                      : 0)
              })`,
            ));
        const g3 = a2.ancestors().reverse();
        return (this._sequence = g3), this._dispatchFunc(this._onChange), true;
      });
    const o = select_default(a);
    if (!o.node()) throw Error("Invalid selecor!");
    if (null == s || !s.length) throw Error("Empty intervals !");
    const d2 = +o.style("width").split("px")[0],
      c2 = n(
        {},
        _,
        {
          margin: n({}, _.margin, r.margin),
          padding: n({}, _.padding, r.padding),
          width: isNaN(d2) ? 1e3 : d2,
        },
        r,
      ),
      {
        width: g2,
        height: m,
        intervalSum: p,
        onChange: v,
        transition: x,
        simplify: u,
        neighborWidth: f,
        tickLength: y,
      } = c2;
    (this.transition = x),
      (this._onChange = v),
      (this.font = `${c2.fontSize}px ${c2.fontFamily}`),
      (this.intervals = s),
      (this._simplify = u),
      (this._neighborWidth = f),
      (this._tickLength = y),
      (this.options = c2),
      (this.hierarchicalData = stratify_default()(s)
        .sum(p)
        .sort((t, i) => i.data.start - t.data.start)),
      (this.root = partition_default()
        .size([
          g2,
          (m - c2.margin.bottom - c2.margin.top) *
            (u ? (this.hierarchicalData.height + 1) / 2 : 1),
        ])
        .padding(0)(this.hierarchicalData)),
      this.root.each((t) => {
        (t.target = { x0: t.x0, x1: t.x1 }), (t.visible = true);
      }),
      (this._sequence = [this.root]),
      (this.svg = o
        .append("svg")
        .attr("viewBox", [0, 0, g2, m])
        .style("font", this.font)),
      (this._ready = false),
      this._init();
  }
  get stage() {
    return this._focus.data.name;
  }
  set stage(t) {
    const i = this.root.find((i2) => i2.data.name === t);
    i && this._clicked(void 0, i);
  }
  get sequence() {
    return this._sequence;
  }
  get ready() {
    return this._ready;
  }
  _init() {
    const t = this,
      i = t.svg;
    (t._cellGroup = i.append("g").attr("id", "cells")),
      (t._cell = t._cellGroup
        .selectAll("g")
        .data(t.root.descendants())
        .join("g")
        .attr("transform", (t2) => `translate(0, ${t2.y0})`)),
      (t._rect = t._drawRect(t._cell).on("click", t._clicked)),
      t._addTitle(t._cell),
      (t._text = t._drawText(t._cell)),
      (t._ticksGroup = i.append("g").attr("id", "ticks")),
      t._cellGroup.call(
        zoom_default()
          .on("zoom", function (i2) {
            const e = i2.sourceEvent;
            if ("wheel" === e.type)
              if (e.wheelDelta < 0) t._clicked(void 0, t._focus);
              else {
                var a, s;
                const { offsetX: i3 } = e,
                  r =
                    e.offsetY +
                    (t._simplify &&
                    null != (a = null == (s = t._focus) ? void 0 : s.y0)
                      ? a
                      : 0),
                  o = t.root.find(
                    (t2) =>
                      t2.target.x0 <= i3 &&
                      t2.target.x1 > i3 &&
                      t2.target.y0 <= r &&
                      t2.target.y1 > r,
                  );
                o && ((t._focus = null), t._clicked(void 0, o));
              }
          })
          .on("end", () => {
            t._rect.attr("cursor", "pointer");
          }),
      ),
      t._clicked(void 0, t.root),
      i.on("pointerleave", () => {
        this._cell.attr("fill-opacity", 1);
      }),
      (this._ready = true);
  }
  _dispatchFunc(t) {
    t && this._ready && t(this._focus);
  }
  _addTitle(t) {
    return t.append("title").text(
      (t2) =>
        `${t2
          .ancestors()
          .map((t3) => t3.data.name)
          .reverse()
          .join(" > ")}`,
    );
  }
  _drawRect(t) {
    return t
      .append("rect")
      .attr("fill", (t2) => t2.data.color)
      .attr("stroke", "white")
      .attr("stroke-width", 0.5)
      .attr("cursor", "pointer")
      .on("pointerenter", (i, e) => {
        const a = e.ancestors().reverse();
        t.attr("fill-opacity", (t2) => (a.includes(t2) ? 1 : 0.5));
      });
  }
  _drawText(t) {
    return t
      .append("text")
      .style("user-select", "none")
      .attr("pointer-events", "none")
      .attr("fill", (t2) => {
        var i;
        return null != (i = t2.data.textColor) ? i : "black";
      })
      .attr("opacity", 0.8)
      .attr("text-anchor", "middle")
      .attr("dominant-baseline", "middle");
  }
  _makeTicksData(t) {
    var i, e;
    const a = this.root.descendants().map((i2) => {
        var e2;
        let a2 = i2.visible;
        const s2 = !t.children && i2.depth === t.depth;
        var r;
        if (a2)
          if (
            !s2 &&
            null != (r = i2.parent) &&
            r.visible &&
            i2.data.start === i2.parent.data.start
          )
            a2 = false;
          else {
            var o;
            a2 =
              i2.target.x1 - i2.target.x0 >=
              h(i2.data.start + this.options.unit, this.font) *
                (1 - 0.05 * (null != (o = i2.data.level) ? o : 0));
          }
        return {
          x: i2.x0,
          y: i2.y0 - (this._simplify ? (s2 ? t.parent.y0 : t.y0) : 0),
          depth: i2.depth,
          targetX:
            (null == i2 || null == (e2 = i2.target) ? void 0 : e2.x0) || 0,
          text: i2.data.start + this.options.unit,
          visible: a2,
        };
      }),
      s = {
        x: this.root.x1,
        y: 0,
        depth: 0,
        targetX:
          (null == (i = this.root) || null == (e = i.target) ? void 0 : e.x1) ||
          this.options.width,
        text: "0",
        visible: true,
      };
    return a.push(s), a;
  }
  _updateTicks(t) {
    return t
      .attr("opacity", (t2) => (t2.visible ? 1 : 0))
      .attr("display", (t2) => (t2.visible ? "block" : "none"))
      .attr("transform", (t2) => `translate(${t2.targetX}, ${t2.y})`)
      .attr("dominant-baseline", "hanging")
      .attr("text-anchor", (t2) =>
        0 === t2.targetX
          ? "start"
          : t2.targetX >= this.root.target.x1
            ? "end"
            : "middle",
      );
  }
  _addTicks(t, i) {
    t.selectAll("g")
      .data(i)
      .join(
        (t2) => {
          const i2 = t2.append("g");
          this._updateTicks(i2),
            i2
              .append("line")
              .attr("stroke", "#555")
              .attr("stroke-width", 1)
              .attr("x1", 0)
              .attr("y1", 0)
              .attr("x2", 0)
              .attr("y2", this._tickLength),
            i2
              .append("text")
              .attr("x", 0)
              .attr("y", this._tickLength + this.options.fontSize / 2)
              .attr("font-size", (t3) => 1 - 0.05 * t3.depth + "em")
              .text((t3) => t3.text)
              .clone(true)
              .lower()
              .attr("stroke-linejoin", "round")
              .attr("stroke-width", 2)
              .attr("stroke", "white");
        },
        (t2) => this._updateTicks(l(t2, this.transition)),
      );
  }
};
export { c as GeoTimeLine, g as GeoTimeScale };
//# sourceMappingURL=@zjugis_geo-timeline.js.map

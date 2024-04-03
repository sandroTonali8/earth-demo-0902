import {
  ArcType_default,
  BillboardCollection_default,
  BillboardGraphics_default,
  BlendOption_default,
  BlendingState_default,
  BoundingSphere_default,
  CallbackProperty_default,
  Cartesian2_default,
  Cartesian3_default,
  Cartographic_default,
  CircleGeometry_default,
  ClassificationType_default,
  ColorGeometryInstanceAttribute_default,
  Color_default,
  ConstantPositionProperty_default,
  ConstantProperty_default,
  Credit_default,
  CylinderGraphics_default,
  DeveloperError_default,
  EllipsoidGeodesic_default,
  Ellipsoid_default,
  Entity_default,
  Event_default,
  GeometryInstance_default,
  HeadingPitchRange_default,
  HeightReference_default,
  IntersectionTests_default,
  JulianDate_default,
  LabelCollection_default,
  LabelGraphics_default,
  LabelStyle_default,
  Math_default,
  Matrix4_default,
  NearFarScalar_default,
  Occluder_default,
  PerInstanceColorAppearance_default,
  PinBuilder_default,
  PointGraphics_default,
  PointPrimitiveCollection_default,
  PolygonGeometry_default,
  PolygonGraphics_default,
  PolygonHierarchy_default,
  PolylineColorAppearance_default,
  PolylineGeometry_default,
  PolylineGraphics_default,
  PrimitiveCollection_default,
  Primitive_default,
  Ray_default,
  Rectangle_default,
  Resource_default,
  RuntimeError_default,
  SceneMode_default,
  SceneTransforms_default,
  ScreenSpaceEventHandler_default,
  ScreenSpaceEventType_default,
  SingleTileImageryProvider_default,
  Transforms_default,
  VerticalOrigin_default,
  defaultValue_default,
  defined_default,
  getFilenameFromUri_default,
  getTimestamp_default,
} from "./chunk-66CJD4J4.js";

import "./chunk-HX3QKG6S.js";

import {
  area,
  convertArea,
  convertLength,
  es_default,
  es_default2,
  intersect,
  polygon,
  randomPoint,
} from "./chunk-76NUHOAQ.js";

import "./chunk-4S6EBNRA.js";

import { __commonJS, __toESM } from "./chunk-2LSFTFF7.js";

// node_modules/@mars3d/heatmap.js/build/heatmap.js
var require_heatmap = __commonJS({
  "node_modules/@mars3d/heatmap.js/build/heatmap.js"(exports, module) {
    (function (name, context, factory) {
      if (typeof module !== "undefined" && module.exports) {
        module.exports = factory();
      } else if (typeof define === "function" && define.amd) {
        define(factory);
      } else {
        context[name] = factory();
      }
    })("h337", exports, function () {
      var HeatmapConfig = {
        defaultRadius: 40,
        defaultRenderer: "canvas2d",
        defaultGradient: {
          0.25: "rgb(0,0,255)",
          0.55: "rgb(0,255,0)",
          0.85: "yellow",
          1: "rgb(255,0,0)",
        },
        defaultMaxOpacity: 1,
        defaultMinOpacity: 0,
        defaultBlur: 0.85,
        defaultXField: "x",
        defaultYField: "y",
        defaultValueField: "value",
        plugins: {},
      };
      var Store = (function StoreClosure() {
        var Store2 = function Store3(config) {
          this._coordinator = {};
          this._data = [];
          this._radi = [];
          this._min = 10;
          this._max = 1;
          this._xField = config["xField"] || config.defaultXField;
          this._yField = config["yField"] || config.defaultYField;
          this._valueField = config["valueField"] || config.defaultValueField;
          if (config["radius"]) {
            this._cfgRadius = config["radius"];
          }
        };
        var defaultRadius = HeatmapConfig.defaultRadius;
        Store2.prototype = {
          // when forceRender = false -> called from setData, omits renderall event
          _organiseData: function (dataPoint, forceRender) {
            var x = dataPoint[this._xField];
            var y = dataPoint[this._yField];
            var radi = this._radi;
            var store = this._data;
            var max = this._max;
            var min = this._min;
            var value = dataPoint[this._valueField] || 1;
            var radius = dataPoint.radius || this._cfgRadius || defaultRadius;
            if (!store[x]) {
              store[x] = [];
              radi[x] = [];
            }
            if (!store[x][y]) {
              store[x][y] = value;
              radi[x][y] = radius;
            } else {
              store[x][y] += value;
            }
            var storedVal = store[x][y];
            if (storedVal > max) {
              if (!forceRender) {
                this._max = storedVal;
              } else {
                this.setDataMax(storedVal);
              }
              return false;
            } else if (storedVal < min) {
              if (!forceRender) {
                this._min = storedVal;
              } else {
                this.setDataMin(storedVal);
              }
              return false;
            } else {
              return {
                x,
                y,
                value,
                radius,
                min,
                max,
              };
            }
          },
          _unOrganizeData: function () {
            var unorganizedData = [];
            var data = this._data;
            var radi = this._radi;
            for (var x in data) {
              for (var y in data[x]) {
                unorganizedData.push({
                  x,
                  y,
                  radius: radi[x][y],
                  value: data[x][y],
                });
              }
            }
            return {
              min: this._min,
              max: this._max,
              data: unorganizedData,
            };
          },
          _onExtremaChange: function () {
            this._coordinator.emit("extremachange", {
              min: this._min,
              max: this._max,
            });
          },
          addData: function () {
            if (arguments[0].length > 0) {
              var dataArr = arguments[0];
              var dataLen = dataArr.length;
              while (dataLen--) {
                this.addData.call(this, dataArr[dataLen]);
              }
            } else {
              var organisedEntry = this._organiseData(arguments[0], true);
              if (organisedEntry) {
                if (this._data.length === 0) {
                  this._min = this._max = organisedEntry.value;
                }
                this._coordinator.emit("renderpartial", {
                  min: this._min,
                  max: this._max,
                  data: [organisedEntry],
                });
              }
            }
            return this;
          },
          setData: function (data) {
            var dataPoints = data.data;
            var pointsLen = dataPoints.length;
            this._data = [];
            this._radi = [];
            for (var i = 0; i < pointsLen; i++) {
              this._organiseData(dataPoints[i], false);
            }
            this._max = data.max;
            this._min = data.min || 0;
            this._onExtremaChange();
            this._coordinator.emit("renderall", this._getInternalData());
            return this;
          },
          removeData: function () {},
          setDataMax: function (max) {
            this._max = max;
            this._onExtremaChange();
            this._coordinator.emit("renderall", this._getInternalData());
            return this;
          },
          setDataMin: function (min) {
            this._min = min;
            this._onExtremaChange();
            this._coordinator.emit("renderall", this._getInternalData());
            return this;
          },
          setCoordinator: function (coordinator) {
            this._coordinator = coordinator;
          },
          _getInternalData: function () {
            return {
              max: this._max,
              min: this._min,
              data: this._data,
              radi: this._radi,
            };
          },
          getData: function () {
            return this._unOrganizeData();
          },
          /*,
          
                TODO: rethink.
          
              getValueAt: function(point) {
                var value;
                var radius = 100;
                var x = point.x;
                var y = point.y;
                var data = this._data;
          
                if (data[x] && data[x][y]) {
                  return data[x][y];
                } else {
                  var values = [];
                  // radial search for datapoints based on default radius
                  for(var distance = 1; distance < radius; distance++) {
                    var neighbors = distance * 2 +1;
                    var startX = x - distance;
                    var startY = y - distance;
          
                    for(var i = 0; i < neighbors; i++) {
                      for (var o = 0; o < neighbors; o++) {
                        if ((i == 0 || i == neighbors-1) || (o == 0 || o == neighbors-1)) {
                          if (data[startY+i] && data[startY+i][startX+o]) {
                            values.push(data[startY+i][startX+o]);
                          }
                        } else {
                          continue;
                        } 
                      }
                    }
                  }
                  if (values.length > 0) {
                    return Math.max.apply(Math, values);
                  }
                }
                return false;
              }*/
        };
        return Store2;
      })();
      var Canvas2dRenderer = (function Canvas2dRendererClosure() {
        var _getColorPalette = function (config) {
          var gradientConfig = config.gradient || config.defaultGradient;
          var paletteCanvas = document.createElement("canvas");
          var paletteCtx = paletteCanvas.getContext("2d", {
            willReadFrequently: true,
          });
          paletteCanvas.width = 256;
          paletteCanvas.height = 1;
          var gradient = paletteCtx.createLinearGradient(0, 0, 256, 1);
          for (var key in gradientConfig) {
            gradient.addColorStop(key, gradientConfig[key]);
          }
          paletteCtx.fillStyle = gradient;
          paletteCtx.fillRect(0, 0, 256, 1);
          return paletteCtx.getImageData(0, 0, 256, 1).data;
        };
        var _getPointTemplate = function (radius, blurFactor) {
          var tplCanvas = document.createElement("canvas");
          var tplCtx = tplCanvas.getContext("2d", { willReadFrequently: true });
          var x = radius;
          var y = radius;
          tplCanvas.width = tplCanvas.height = radius * 2;
          if (blurFactor == 1) {
            tplCtx.beginPath();
            tplCtx.arc(x, y, radius, 0, 2 * Math.PI, false);
            tplCtx.fillStyle = "rgba(0,0,0,1)";
            tplCtx.fill();
          } else {
            var gradient = tplCtx.createRadialGradient(
              x,
              y,
              radius * blurFactor,
              x,
              y,
              radius,
            );
            gradient.addColorStop(0, "rgba(0,0,0,1)");
            gradient.addColorStop(1, "rgba(0,0,0,0)");
            tplCtx.fillStyle = gradient;
            tplCtx.fillRect(0, 0, 2 * radius, 2 * radius);
          }
          return tplCanvas;
        };
        var _prepareData = function (data) {
          var renderData = [];
          var min = data.min;
          var max = data.max;
          var radi = data.radi;
          var data = data.data;
          var xValues = Object.keys(data);
          var xValuesLen = xValues.length;
          while (xValuesLen--) {
            var xValue = xValues[xValuesLen];
            var yValues = Object.keys(data[xValue]);
            var yValuesLen = yValues.length;
            while (yValuesLen--) {
              var yValue = yValues[yValuesLen];
              var value = data[xValue][yValue];
              var radius = radi[xValue][yValue];
              renderData.push({
                x: xValue,
                y: yValue,
                value,
                radius,
              });
            }
          }
          return {
            min,
            max,
            data: renderData,
          };
        };
        function Canvas2dRenderer2(config) {
          var container = config.container;
          var shadowCanvas = (this.shadowCanvas =
            document.createElement("canvas"));
          var canvas = (this.canvas =
            config.canvas || document.createElement("canvas"));
          var renderBoundaries = (this._renderBoundaries = [1e4, 1e4, 0, 0]);
          var computed = getComputedStyle(config.container) || {};
          canvas.className = "heatmap-canvas";
          this._width =
            canvas.width =
            shadowCanvas.width =
              config.width || +computed.width.replace(/px/, "");
          this._height =
            canvas.height =
            shadowCanvas.height =
              config.height || +computed.height.replace(/px/, "");
          this.shadowCtx = shadowCanvas.getContext("2d", {
            willReadFrequently: true,
          });
          this.ctx = canvas.getContext("2d", { willReadFrequently: true });
          canvas.style.cssText = shadowCanvas.style.cssText =
            "position:absolute;left:0;top:0;";
          container.style.position = "relative";
          container.appendChild(canvas);
          this._palette = _getColorPalette(config);
          this._templates = {};
          this._setStyles(config);
        }
        Canvas2dRenderer2.prototype = {
          renderPartial: function (data) {
            if (data.data.length > 0) {
              this._drawAlpha(data);
              this._colorize();
            }
          },
          renderAll: function (data) {
            this._clear();
            if (data.data.length > 0) {
              this._drawAlpha(_prepareData(data));
              this._colorize();
            }
          },
          _updateGradient: function (config) {
            this._palette = _getColorPalette(config);
          },
          updateConfig: function (config) {
            if (config["gradient"]) {
              this._updateGradient(config);
            }
            this._setStyles(config);
          },
          setDimensions: function (width, height) {
            this._width = width;
            this._height = height;
            this.canvas.width = this.shadowCanvas.width = width;
            this.canvas.height = this.shadowCanvas.height = height;
          },
          _clear: function () {
            this.shadowCtx.clearRect(0, 0, this._width, this._height);
            this.ctx.clearRect(0, 0, this._width, this._height);
          },
          _setStyles: function (config) {
            this._blur =
              config.blur == 0 ? 0 : config.blur || config.defaultBlur;
            if (config.backgroundColor) {
              this.canvas.style.backgroundColor = config.backgroundColor;
            }
            this._width =
              this.canvas.width =
              this.shadowCanvas.width =
                config.width || this._width;
            this._height =
              this.canvas.height =
              this.shadowCanvas.height =
                config.height || this._height;
            this._opacity = (config.opacity || 0) * 255;
            this._maxOpacity =
              (config.maxOpacity || config.defaultMaxOpacity) * 255;
            this._minOpacity =
              (config.minOpacity || config.defaultMinOpacity) * 255;
            this._useGradientOpacity = !!config.useGradientOpacity;
          },
          _drawAlpha: function (data) {
            var min = (this._min = data.min);
            var max = (this._max = data.max);
            var data = data.data || [];
            var dataLen = data.length;
            var blur = 1 - this._blur;
            while (dataLen--) {
              var point = data[dataLen];
              var x = point.x;
              var y = point.y;
              var radius = point.radius;
              var value = Math.min(point.value, max);
              var rectX = x - radius;
              var rectY = y - radius;
              var shadowCtx = this.shadowCtx;
              var tpl;
              if (!this._templates[radius]) {
                this._templates[radius] = tpl = _getPointTemplate(radius, blur);
              } else {
                tpl = this._templates[radius];
              }
              var templateAlpha = (value - min) / (max - min);
              shadowCtx.globalAlpha =
                templateAlpha < 0.01 ? 0.01 : templateAlpha;
              shadowCtx.drawImage(tpl, rectX, rectY);
              if (rectX < this._renderBoundaries[0]) {
                this._renderBoundaries[0] = rectX;
              }
              if (rectY < this._renderBoundaries[1]) {
                this._renderBoundaries[1] = rectY;
              }
              if (rectX + 2 * radius > this._renderBoundaries[2]) {
                this._renderBoundaries[2] = rectX + 2 * radius;
              }
              if (rectY + 2 * radius > this._renderBoundaries[3]) {
                this._renderBoundaries[3] = rectY + 2 * radius;
              }
            }
          },
          _colorize: function () {
            var x = this._renderBoundaries[0];
            var y = this._renderBoundaries[1];
            var width = this._renderBoundaries[2] - x;
            var height = this._renderBoundaries[3] - y;
            var maxWidth = this._width;
            var maxHeight = this._height;
            var opacity = this._opacity;
            var maxOpacity = this._maxOpacity;
            var minOpacity = this._minOpacity;
            var useGradientOpacity = this._useGradientOpacity;
            if (x < 0) {
              x = 0;
            }
            if (y < 0) {
              y = 0;
            }
            if (x + width > maxWidth) {
              width = maxWidth - x;
            }
            if (y + height > maxHeight) {
              height = maxHeight - y;
            }
            var img = this.shadowCtx.getImageData(x, y, width, height);
            var imgData = img.data;
            var len = imgData.length;
            var palette = this._palette;
            for (var i = 3; i < len; i += 4) {
              var alpha = imgData[i];
              var offset = alpha * 4;
              if (!offset) {
                continue;
              }
              var finalAlpha;
              if (opacity > 0) {
                finalAlpha = opacity;
              } else {
                if (alpha < maxOpacity) {
                  if (alpha < minOpacity) {
                    finalAlpha = minOpacity;
                  } else {
                    finalAlpha = alpha;
                  }
                } else {
                  finalAlpha = maxOpacity;
                }
              }
              imgData[i - 3] = palette[offset];
              imgData[i - 2] = palette[offset + 1];
              imgData[i - 1] = palette[offset + 2];
              imgData[i] = useGradientOpacity
                ? palette[offset + 3]
                : finalAlpha;
            }
            this.ctx.putImageData(img, x, y);
            this._renderBoundaries = [1e3, 1e3, 0, 0];
          },
          getValueAt: function (point) {
            var value;
            var shadowCtx = this.shadowCtx;
            var img = shadowCtx.getImageData(point.x, point.y, 1, 1);
            var data = img.data[3];
            var max = this._max;
            var min = this._min;
            value = (Math.abs(max - min) * (data / 255)) >> 0;
            return value;
          },
          getDataURL: function () {
            return this.canvas.toDataURL();
          },
        };
        return Canvas2dRenderer2;
      })();
      var Renderer = (function RendererClosure() {
        var rendererFn = false;
        if (HeatmapConfig["defaultRenderer"] === "canvas2d") {
          rendererFn = Canvas2dRenderer;
        }
        return rendererFn;
      })();
      var Util = {
        merge: function () {
          var merged = {};
          var argsLen = arguments.length;
          for (var i = 0; i < argsLen; i++) {
            var obj = arguments[i];
            for (var key in obj) {
              merged[key] = obj[key];
            }
          }
          return merged;
        },
      };
      var Heatmap = (function HeatmapClosure() {
        var Coordinator = (function CoordinatorClosure() {
          function Coordinator2() {
            this.cStore = {};
          }
          Coordinator2.prototype = {
            on: function (evtName, callback, scope) {
              var cStore = this.cStore;
              if (!cStore[evtName]) {
                cStore[evtName] = [];
              }
              cStore[evtName].push(function (data) {
                return callback.call(scope, data);
              });
            },
            emit: function (evtName, data) {
              var cStore = this.cStore;
              if (cStore[evtName]) {
                var len = cStore[evtName].length;
                for (var i = 0; i < len; i++) {
                  var callback = cStore[evtName][i];
                  callback(data);
                }
              }
            },
          };
          return Coordinator2;
        })();
        var _connect = function (scope) {
          var renderer = scope._renderer;
          var coordinator = scope._coordinator;
          var store = scope._store;
          coordinator.on("renderpartial", renderer.renderPartial, renderer);
          coordinator.on("renderall", renderer.renderAll, renderer);
          coordinator.on("extremachange", function (data) {
            scope._config.onExtremaChange &&
              scope._config.onExtremaChange({
                min: data.min,
                max: data.max,
                gradient:
                  scope._config["gradient"] || scope._config["defaultGradient"],
              });
          });
          store.setCoordinator(coordinator);
        };
        function Heatmap2() {
          var config = (this._config = Util.merge(
            HeatmapConfig,
            arguments[0] || {},
          ));
          this._coordinator = new Coordinator();
          if (config["plugin"]) {
            var pluginToLoad = config["plugin"];
            if (!HeatmapConfig.plugins[pluginToLoad]) {
              throw new Error(
                "Plugin '" +
                  pluginToLoad +
                  "' not found. Maybe it was not registered.",
              );
            } else {
              var plugin = HeatmapConfig.plugins[pluginToLoad];
              this._renderer = new plugin.renderer(config);
              this._store = new plugin.store(config);
            }
          } else {
            this._renderer = new Renderer(config);
            this._store = new Store(config);
          }
          _connect(this);
        }
        Heatmap2.prototype = {
          addData: function () {
            this._store.addData.apply(this._store, arguments);
            return this;
          },
          removeData: function () {
            this._store.removeData &&
              this._store.removeData.apply(this._store, arguments);
            return this;
          },
          setData: function () {
            this._store.setData.apply(this._store, arguments);
            return this;
          },
          setDataMax: function () {
            this._store.setDataMax.apply(this._store, arguments);
            return this;
          },
          setDataMin: function () {
            this._store.setDataMin.apply(this._store, arguments);
            return this;
          },
          configure: function (config) {
            this._config = Util.merge(this._config, config);
            this._renderer.updateConfig(this._config);
            this._coordinator.emit("renderall", this._store._getInternalData());
            return this;
          },
          repaint: function () {
            this._coordinator.emit("renderall", this._store._getInternalData());
            return this;
          },
          getData: function () {
            return this._store.getData();
          },
          getDataURL: function () {
            return this._renderer.getDataURL();
          },
          getValueAt: function (point) {
            if (this._store.getValueAt) {
              return this._store.getValueAt(point);
            } else if (this._renderer.getValueAt) {
              return this._renderer.getValueAt(point);
            } else {
              return null;
            }
          },
        };
        return Heatmap2;
      })();
      var heatmapFactory = {
        create: function (config) {
          return new Heatmap(config);
        },
        register: function (pluginKey, plugin) {
          HeatmapConfig.plugins[pluginKey] = plugin;
        },
      };
      return heatmapFactory;
    });
  },
});

// node_modules/@cesium-extends/primitive-geojson/node_modules/nanoid/index.browser.js
var nanoid = (size = 21) =>
  crypto.getRandomValues(new Uint8Array(size)).reduce((id, byte) => {
    byte &= 63;
    if (byte < 36) {
      id += byte.toString(36);
    } else if (byte < 62) {
      id += (byte - 26).toString(36).toUpperCase();
    } else if (byte > 62) {
      id += "-";
    } else {
      id += "_";
    }
    return id;
  }, "");

// node_modules/@cesium-extends/primitive-geojson/dist/index.js
var BasicGraphicLayer = class {
  constructor(options) {
    this._subscribIds = [];
    this._subscriber = options.subscriber;
    this._changed = new Event_default();
  }
  addSubscribers(callback, eventType) {
    if (!this._subscriber) return;
    const id = this._subscriber.addExternal(callback, eventType);
    if (id) this._subscribIds.push(id);
  }
  removeSubscribers(ids) {
    var _a;
    (_a = this._subscriber) == null
      ? void 0
      : _a.removeExternal(ids ?? this._subscribIds);
  }
};
function defaultCrsFunction(coordinates) {
  return Cartesian3_default.fromDegrees(
    coordinates[0],
    coordinates[1],
    coordinates[2],
  );
}
var crsNames = {
  "urn:ogc:def:crs:OGC:1.3:CRS84": defaultCrsFunction,
  "EPSG:4326": defaultCrsFunction,
  "urn:ogc:def:crs:EPSG::4326": defaultCrsFunction,
};
var crsLinkHrefs = {};
var crsLinkTypes = {};
function coordinatesArrayToCartesianArray(coordinates, crsFunction) {
  const positions = new Array(coordinates.length);
  coordinates.map((coor, i) => {
    positions[i] = crsFunction(coor);
  });
  return positions;
}
var geoJsonObjectTypes = {
  Feature: processFeature,
  FeatureCollection: processFeatureCollection,
  GeometryCollection: processGeometryCollection,
  LineString: processLineString,
  MultiLineString: processMultiLineString,
  MultiPoint: processMultiPoint,
  MultiPolygon: processMultiPolygon,
  Point: processPoint,
  Polygon: processPolygon,
};
var geometryTypes = {
  GeometryCollection: processGeometryCollection,
  LineString: processLineString,
  MultiLineString: processMultiLineString,
  MultiPoint: processMultiPoint,
  MultiPolygon: processMultiPolygon,
  Point: processPoint,
  Polygon: processPolygon,
};
function processFeature(geoJsonLayer, feature, notUsed, crsFunction, options) {
  if (feature.geometry === null) {
    return;
  }
  if (!defined_default(feature.geometry)) {
    throw new RuntimeError_default("feature.geometry is required.");
  }
  const geometryType = feature.geometry.type;
  const geometryHandler = geometryTypes[geometryType];
  if (!defined_default(geometryHandler)) {
    throw new RuntimeError_default(`Unknown geometry type: ${geometryType}`);
  }
  geometryHandler(
    geoJsonLayer,
    feature,
    feature.geometry,
    crsFunction,
    options,
  );
}
function processFeatureCollection(
  geoJsonLayer,
  featureCollection,
  notUsed,
  crsFunction,
  options,
) {
  const features = featureCollection.features;
  features.map((feature) => {
    processFeature(geoJsonLayer, feature, void 0, crsFunction, options);
  });
}
function processGeometryCollection(
  geoJsonLayer,
  geoJson,
  geometryCollection,
  crsFunction,
  options,
) {
  const geometries = geometryCollection.geometries;
  geometries.map((geometry) => {
    const geometryType = geometry.type;
    const geometryHandler = geometryTypes[geometryType];
    if (!defined_default(geometryHandler)) {
      throw new RuntimeError_default(`Unknown geometry type: ${geometryType}`);
    }
    geometryHandler(geoJsonLayer, geoJson, geometry, crsFunction, options);
  });
}
function createPoint(geoJsonLayer, geoJson, crsFunction, coordinates, options) {
  const symbol = options.markerSymbol;
  const color = options.markerColor;
  const size = options.markerSize;
  const properties = geoJson.properties ?? {};
  geoJsonLayer.addPoint({
    type: "Point",
    position: crsFunction(coordinates),
    style: {
      color,
      pixelSize: size,
      outlineColor: options.stroke,
      outlineWidth: options.strokeWidth,
    },
    properties,
  });
  if (!symbol) return;
  let canvasOrPromise;
  if (symbol !== "" && defined_default(symbol)) {
    if (symbol.length === 1) {
      canvasOrPromise = geoJsonLayer.pinBuilder.fromText(
        symbol.toUpperCase(),
        color,
        size,
      );
    } else {
      canvasOrPromise = geoJsonLayer.pinBuilder.fromMakiIconId(
        symbol,
        color,
        size,
      );
    }
  } else {
    canvasOrPromise = geoJsonLayer.pinBuilder.fromColor(color, size);
  }
  const billboard = geoJsonLayer.addBillboard({
    type: "Billboard",
    position: crsFunction(coordinates),
    style: {
      verticalOrigin: VerticalOrigin_default.BOTTOM,
      heightReference:
        coordinates.length === 2 && options.clampToGround
          ? HeightReference_default.CLAMP_TO_GROUND
          : void 0,
    },
    properties,
  });
  const promise = Promise.resolve(canvasOrPromise)
    .then(function (image) {
      billboard.image = image;
    })
    .catch(function () {
      billboard.image = geoJsonLayer.pinBuilder.fromColor(color, size);
    });
  geoJsonLayer._promises.push(promise);
}
function processPoint(geoJsonLayer, geoJson, geometry, crsFunction, options) {
  createPoint(
    geoJsonLayer,
    geoJson,
    crsFunction,
    geometry.coordinates,
    options,
  );
}
function processMultiPoint(
  geoJsonLayer,
  geoJson,
  geometry,
  crsFunction,
  options,
) {
  geometry.coordinates.map((coor) =>
    createPoint(geoJsonLayer, geoJson, crsFunction, coor, options),
  );
}
function createLineString(
  geoJsonLayer,
  geoJson,
  crsFunction,
  coordinates,
  options,
) {
  const properties = geoJson.properties ?? {};
  const positions = coordinatesArrayToCartesianArray(coordinates, crsFunction);
  geoJsonLayer.addPolyline({
    type: "Polyline",
    positions,
    properties,
    style: {
      material: options.fill,
      width: options.strokeWidth,
    },
  });
}
function processLineString(
  geoJsonLayer,
  geoJson,
  geometry,
  crsFunction,
  options,
) {
  createLineString(
    geoJsonLayer,
    geoJson,
    crsFunction,
    geometry.coordinates,
    options,
  );
}
function processMultiLineString(
  geoJsonLayer,
  geoJson,
  geometry,
  crsFunction,
  options,
) {
  const lineStrings = geometry.coordinates;
  lineStrings.map((lineString) => {
    createLineString(geoJsonLayer, geoJson, crsFunction, lineString, options);
  });
}
function createPolygon(
  geoJsonLayer,
  geoJson,
  crsFunction,
  coordinates,
  options,
) {
  if (coordinates.length === 0 || coordinates[0].length === 0) {
    return;
  }
  const properties = geoJson.properties ?? {};
  const positions = coordinatesArrayToCartesianArray(
    coordinates[0],
    crsFunction,
  );
  geoJsonLayer.addPolygon({
    type: "Polygon",
    positions,
    style: {
      material: options.fill,
      outlineColor: options.stroke,
      outlineWidth: options.strokeWidth,
    },
    properties,
  });
}
function processPolygon(geoJsonLayer, geoJson, geometry, crsFunction, options) {
  createPolygon(
    geoJsonLayer,
    geoJson,
    crsFunction,
    geometry.coordinates,
    options,
  );
}
function processMultiPolygon(
  geoJsonLayer,
  geoJson,
  geometry,
  crsFunction,
  options,
) {
  const polygons = geometry.coordinates;
  polygons.map((polygon2) => {
    createPolygon(geoJsonLayer, geoJson, crsFunction, polygon2, options);
  });
}
function getPositionsCenter(positions, height) {
  const polygon$1 = polygon([positions.map((item) => [item.x, item.y])]);
  const polyCenter = BoundingSphere_default.fromPoints(positions).center;
  const polyCentroid = es_default(polygon$1);
  const center = new Cartesian3_default(
    polyCentroid.geometry.coordinates[0],
    polyCentroid.geometry.coordinates[1],
    polyCenter.z,
  );
  return {
    cartesian3: Ellipsoid_default.WGS84.scaleToGeodeticSurface(center),
    height,
  };
}
var DefaultColor = Color_default.fromCssColorString("#FC4C02");
var DefaultOptions = {
  markerSize: 10,
  markerColor: DefaultColor,
  stroke: Color_default.WHITE,
  strokeWidth: 2,
  fill: DefaultColor,
  clampToGround: false,
};
var GeoJsonPrimitiveLayer = class extends BasicGraphicLayer {
  constructor(options = {}) {
    super(options);
    this._featureItems = [];
    this._circleInstances = [];
    this._polygonInstances = [];
    this._polylineInstances = [];
    this._isDestroyed = false;
    this._error = new Event_default();
    this._isLoading = false;
    this._loading = new Event_default();
    this._pinBuilder = new PinBuilder_default();
    this._primitiveCollection = new PrimitiveCollection_default();
    this._billboardCollection = new BillboardCollection_default();
    this._labelCollection = new LabelCollection_default();
    this._pointCollection = new PointPrimitiveCollection_default({
      blendOption: BlendOption_default.TRANSLUCENT,
    });
    this._options = { ...DefaultOptions, ...options.options };
    this._promises = [];
    this._credit = void 0;
  }
  get billboardCollection() {
    return this._billboardCollection;
  }
  get labelCollection() {
    return this._labelCollection;
  }
  get pointPrimitiveCollection() {
    return this._pointCollection;
  }
  get primitiveCollection() {
    return this._primitiveCollection;
  }
  get polygonPrimitive() {
    return this._polygonPrimitive;
  }
  get circlePrimitive() {
    return this._circlePrimitive;
  }
  get polylinePrimitive() {
    return this._polylinePrimitive;
  }
  get featureItems() {
    return this._featureItems;
  }
  get pinBuilder() {
    return this._pinBuilder;
  }
  /**
   * Gets or sets a human-readable name for this instance.
   * @type {String}
   */
  get name() {
    return this._name;
  }
  set name(value) {
    if (this._name !== value) {
      this._name = value;
      this._changed.raiseEvent(this);
    }
  }
  /**
   * Gets a value indicating if the data source is currently loading data.
   * @type {Boolean}
   */
  get loading() {
    return this._isLoading;
  }
  /**
   * Gets an event that will be raised when the underlying data changes.
   * @type {Event}
   */
  get changedEvent() {
    return this._changed;
  }
  get credit() {
    return this._credit;
  }
  /**
   * Gets an event that will be raised if an error is encountered during processing.
   * @type {Event}
   */
  get errorEvent() {
    return this._error;
  }
  /**
   * Gets an event that will be raised when the data source either starts or stops loading.
   * @type {Event}
   */
  get loadingEvent() {
    return this._loading;
  }
  /**
   * Gets whether or not this data source should be displayed.
   * @type {Boolean}
   */
  get show() {
    return this._primitiveCollection.show;
  }
  set show(value) {
    this._primitiveCollection.show = value;
  }
  /**
   * Gets an object that maps the name of a crs to a callback function which takes a GeoJSON coordinate
   * and transforms it into a WGS84 Earth-fixed Cartesian.  Older versions of GeoJSON which
   * supported the EPSG type can be added to this list as well, by specifying the complete EPSG name,
   * for example 'EPSG:4326'.
   * @type {Object}
   */
  get crsNames() {
    return crsNames;
  }
  /**
   * Gets an object that maps the href property of a crs link to a callback function
   * which takes the crs properties object and returns a Promise that resolves
   * to a function that takes a GeoJSON coordinate and transforms it into a WGS84 Earth-fixed Cartesian.
   * Items in this object take precedence over those defined in <code>crsLinkHrefs</code>, assuming
   * the link has a type specified.
   * @type {Object}
   */
  get crsLinkHrefs() {
    return crsLinkHrefs;
  }
  /**
   * Gets an object that maps the type property of a crs link to a callback function
   * which takes the crs properties object and returns a Promise that resolves
   * to a function that takes a GeoJSON coordinate and transforms it into a WGS84 Earth-fixed Cartesian.
   * Items in <code>crsLinkHrefs</code> take precedence over this object.
   * @type {Object}
   */
  get crsLinkTypes() {
    return crsLinkTypes;
  }
  get isDestroyed() {
    return this._isDestroyed;
  }
  get geojson() {
    return this._geojson;
  }
  _generateId() {
    return nanoid();
  }
  addBillboard(item) {
    const { position, style } = item;
    const id = this._generateId();
    const instance = this._billboardCollection.add({
      id,
      position,
      ...style,
    });
    this.addFeatureItem({
      ...item,
      id,
      instance,
      center: { cartesian3: position },
    });
    return instance;
  }
  addLabel(item) {
    const { position, style } = item;
    const id = this._generateId();
    const instance = this._labelCollection.add({
      id,
      position,
      ...style,
    });
    return instance;
  }
  addPoint(item) {
    const { position, style } = item;
    const id = this._generateId();
    const instance = this._pointCollection.add({
      id,
      position,
      ...style,
    });
    this.addFeatureItem({
      ...item,
      id,
      instance,
      center: { cartesian3: position },
    });
    return instance;
  }
  addCircle(item) {
    const { position, style } = item;
    const id = this._generateId();
    const geometry = new CircleGeometry_default({
      center: position,
      extrudedHeight: style == null ? void 0 : style.extrudedHeight,
      radius: (style == null ? void 0 : style.radius) ?? 1e3,
    });
    const instance = new GeometryInstance_default({
      geometry,
      attributes: {
        color: ColorGeometryInstanceAttribute_default.fromColor(
          (style == null ? void 0 : style.color) ?? this._options.fill,
        ),
      },
      id,
    });
    this._circleInstances.push(instance);
    this.addFeatureItem({
      ...item,
      id,
      instance: geometry,
      center: { cartesian3: item.position },
    });
    return instance;
  }
  addPolygon(item) {
    const { positions, style } = item;
    const id = this._generateId();
    const geometry = new PolygonGeometry_default({
      polygonHierarchy: new PolygonHierarchy_default(positions),
      vertexFormat: PerInstanceColorAppearance_default.VERTEX_FORMAT,
      extrudedHeight: style == null ? void 0 : style.extrudedHeight,
      arcType: ArcType_default.RHUMB,
    });
    const instance = new GeometryInstance_default({
      geometry,
      attributes: {
        color: ColorGeometryInstanceAttribute_default.fromColor(
          (style == null ? void 0 : style.material) ?? this._options.fill,
        ),
      },
      id,
    });
    this._polygonInstances.push(instance);
    this.addFeatureItem({
      ...item,
      id,
      instance: geometry,
      center: getPositionsCenter(
        item.positions,
        style == null ? void 0 : style.extrudedHeight,
      ),
    });
    this.addPolyline(
      {
        type: "Polyline",
        positions,
        style: {
          width: style == null ? void 0 : style.outlineWidth,
          material: style == null ? void 0 : style.outlineColor,
        },
      },
      false,
    );
    return instance;
  }
  addPolyline(item, addFeature = true) {
    const { positions, style } = item;
    const id = this._generateId();
    const geometry = new PolylineGeometry_default({
      positions,
      vertexFormat: PolylineColorAppearance_default.VERTEX_FORMAT,
      width: style == null ? void 0 : style.width,
      arcType: ArcType_default.RHUMB,
    });
    const instance = new GeometryInstance_default({
      geometry,
      attributes: {
        color: ColorGeometryInstanceAttribute_default.fromColor(
          (style == null ? void 0 : style.material) ?? this._options.stroke,
        ),
      },
      id,
    });
    this._polylineInstances.push(instance);
    if (addFeature)
      this.addFeatureItem({
        ...item,
        id,
        instance: geometry,
        center: {
          cartesian3: item.positions[Math.floor(item.positions.length / 2)],
        },
      });
    return instance;
  }
  addFeatureItem(item) {
    this._featureItems.push(item);
    return item;
  }
  /**
   * 根据id获取FeatureItem
   * @param {string} id
   * @returns {PrimitiveItem | undefined} FeatureItem
   */
  getFeatureItemById(id) {
    return this._featureItems.find((item) => item.id === id);
  }
  /**
   * remove featureItem from primitive collection
   * @param {string} id featureItem id
   */
  removeFeatureItemById(id) {
    const feature = this._featureItems.find((item) => item.id === id);
    if (feature && feature.instance) {
      switch (feature.type) {
        case "Point":
          this._pointCollection.remove(feature.instance);
          break;
        case "Billboard":
          this._billboardCollection.remove(feature.instance);
          break;
        case "Label":
          this._labelCollection.remove(feature.instance);
          break;
      }
    }
    this._featureItems = this._featureItems.filter((item) => item.id !== id);
    return false;
  }
  /**
   * Asynchronously loads the provided GeoJSON or TopoJSON data, replacing any existing data.
   *
   * @param {Resource|String|Object} data A url, GeoJSON object to be loaded.
   * @param {Object} [options] An object with the following properties:
   * @param {String} [options.sourceUri] Overrides the url to use for resolving relative links.
   * @returns {Promise.<GeoJsonPrimitiveLayer>} a promise that will resolve when the GeoJSON is loaded.
   */
  async load(url, options = {}) {
    let data = url;
    if (!defined_default(data)) {
      throw new DeveloperError_default("data is required.");
    }
    this._isLoading = true;
    let credit = options.credit;
    if (typeof credit === "string") {
      credit = new Credit_default(credit);
    }
    this._credit = credit;
    let promise = data;
    let sourceUri = options.sourceUri;
    if (typeof data === "string") {
      data = new Resource_default({ url: data });
    }
    if (data instanceof Resource_default) {
      promise = data.fetchJson();
      sourceUri = sourceUri ?? data.getUrlComponent();
    }
    try {
      const geoJson = await Promise.resolve(promise);
      this._geojson = geoJson;
      return await this.preload(geoJson, options, sourceUri, true);
    } catch (error) {
      this._isLoading = false;
      this._error.raiseEvent(error);
      throw error;
    }
  }
  async preload(geoJson, layerOptions, sourceUri, clear) {
    const options = { ...this._options, ...layerOptions };
    let name;
    if (sourceUri) {
      name = getFilenameFromUri_default(sourceUri);
    }
    if (name && this._name !== name) {
      this._name = name;
      this._changed.raiseEvent(this);
    }
    const typeHandler = geoJsonObjectTypes[geoJson.type];
    if (!defined_default(typeHandler)) {
      throw new RuntimeError_default(
        `Unsupported GeoJSON object type: ${geoJson.type}`,
      );
    }
    const crs = geoJson.crs;
    let crsFunction = crs !== null ? defaultCrsFunction : null;
    if (defined_default(crs)) {
      if (!defined_default(crs.properties)) {
        throw new RuntimeError_default("crs.properties is undefined.");
      }
      const properties = crs.properties;
      if (crs.type === "name") {
        crsFunction = crsNames[properties.name];
        if (!defined_default(crsFunction)) {
          throw new RuntimeError_default(
            `Unknown crs name: ${properties.name}`,
          );
        }
      } else if (crs.type === "link") {
        let handler = crsLinkHrefs[properties.href];
        if (!defined_default(handler)) {
          handler = crsLinkTypes[properties.type];
        }
        if (!defined_default(handler)) {
          throw new RuntimeError_default(
            `Unable to resolve crs link: ${JSON.stringify(properties)}`,
          );
        }
        crsFunction = handler(properties);
      } else if (crs.type === "EPSG") {
        crsFunction = crsNames[`EPSG:${properties.code}`];
        if (!defined_default(crsFunction)) {
          throw new RuntimeError_default(
            `Unknown crs EPSG code: ${properties.code}`,
          );
        }
      } else {
        throw new RuntimeError_default(`Unknown crs type: ${crs.type}`);
      }
    }
    return Promise.resolve(crsFunction).then(async (crsFunc) => {
      if (clear) {
        this._primitiveCollection.removeAll();
      }
      if (crsFunc !== null) {
        typeHandler(this, geoJson, geoJson, crsFunc, options);
      }
      await Promise.all(this._promises);
      this._promises.length = 0;
      this._isLoading = false;
      this.reloadPrimitive();
      return this;
    });
  }
  removeAllPrimitive() {
    this.primitiveCollection.removeAll();
    this._billboardCollection = new BillboardCollection_default();
    this._labelCollection = new LabelCollection_default();
    this._pointCollection = new PointPrimitiveCollection_default({
      blendOption: BlendOption_default.TRANSLUCENT,
    });
    this._featureItems = [];
    this._circleInstances = [];
    this._polygonInstances = [];
    this._polylineInstances = [];
  }
  reloadPrimitive(depthTest = this._options.depthTest ?? false) {
    const appearance = depthTest
      ? new PerInstanceColorAppearance_default({
          translucent: false,
          renderState: {
            depthTest: {
              enabled: true,
            },
            depthMask: true,
            blending: BlendingState_default.PRE_MULTIPLIED_ALPHA_BLEND,
          },
        })
      : new PerInstanceColorAppearance_default({
          flat: true,
          translucent: false,
          closed: true,
          renderState: {
            depthTest: false,
            depthMask: false,
            blending: BlendingState_default.PRE_MULTIPLIED_ALPHA_BLEND,
          },
        });
    this._circlePrimitive = new Primitive_default({
      geometryInstances: this._circleInstances,
      appearance,
      asynchronous: false,
    });
    this._polygonPrimitive = new Primitive_default({
      geometryInstances: this._polygonInstances,
      appearance,
      asynchronous: false,
    });
    this._polylinePrimitive = new Primitive_default({
      geometryInstances: this._polylineInstances,
      appearance: new PolylineColorAppearance_default({
        translucent: false,
      }),
      asynchronous: false,
    });
    this._primitiveCollection.add(this._circlePrimitive);
    this._primitiveCollection.add(this._polygonPrimitive);
    this._primitiveCollection.add(this._polylinePrimitive);
    this._primitiveCollection.add(this._billboardCollection);
    this._primitiveCollection.add(this._labelCollection);
    this._primitiveCollection.add(this._pointCollection);
  }
  destroy() {
    this.primitiveCollection.removeAll();
    this.removeSubscribers();
    this._featureItems = [];
    this._polygonInstances = [];
    this._polylineInstances = [];
    this._isDestroyed = true;
    return true;
  }
};

// node_modules/@cesium-extends/geojson-render/dist/index.js
var DefaultColor2 = "#FC4C02";
var NoDataColor = "#000000";
async function geojsonStatisticQuery(data, params) {
  const { columnName, segNum, maxLen } = params;
  if (!columnName) return null;
  const total = data.length;
  const values = data.map((item) => item[columnName]);
  const numValues = values
    .filter((item) => typeof item === "number")
    .sort((a, b) => a - b);
  const numCount = numValues.length;
  const result = {
    total,
    sections: [],
    values: [],
    min: numValues[0],
    max: numValues[numCount - 1],
  };
  if (maxLen !== void 0) {
    for (let i = 0; i < total; i += 1) {
      const val = values[i];
      if (result.values.length === maxLen) break;
      if (!result.values.includes(val)) {
        result.values.push(val);
      }
    }
  }
  if (segNum) {
    const step = numCount / segNum;
    for (let j = 0; j <= numCount; j += step) {
      const val = numValues[Math.floor(j)];
      result.sections.push(val);
    }
    result.sections[segNum] = result.max;
  }
  return result;
}
var DefaultItem = {
  label: "default",
  value: DefaultColor2,
};
var DefaultItem2 = {
  label: "default",
  value: NoDataColor,
};
var single2paintColor = (color, opacity = 1) => {
  if (!color)
    return Color_default.fromCssColorString(DefaultColor2).withAlpha(opacity);
  if (typeof color === "string")
    return Color_default.fromCssColorString(color).withAlpha(opacity);
  return Color_default.fromCssColorString(
    `rgba(${color.r}, ${color.g}, ${color.b}, ${color.a})`,
  );
};
var transCustomColorItem = (items, opacity = 1) => {
  return items.map((item) => ({
    label: item.label,
    value: single2paintColor(item.value, opacity),
  }));
};
var section2CustomColor = async (data, config) => {
  const { field, color: colors } = config;
  const sectionType = config["section-type"];
  const result = [];
  const colorNum = colors == null ? void 0 : colors.length;
  if (!data || !colorNum || !field) return [DefaultItem];
  if (sectionType) {
    const res = await geojsonStatisticQuery(data, {
      hasMinMax: sectionType === "average",
      columnName: field,
      segNum: sectionType === "natural" ? colorNum : 0,
    });
    if (!res) return [DefaultItem];
    if (sectionType === "average") {
      const min = res.min;
      const max = res.max;
      if (typeof min !== "number" || typeof max !== "number")
        return [DefaultItem];
      const step = (max - min) / colorNum;
      for (let i = 0; i < colorNum; i += 1) {
        result.push({
          label: [min + step * i, min + step * (i + 1)],
          value: colors[i],
        });
      }
    }
    if (sectionType === "natural") {
      for (let i = 0; i < colorNum; i += 1) {
        const section0 = res.sections[i];
        const section1 = res.sections[i + 1];
        if (typeof section0 !== "number" || typeof section1 !== "number")
          return [DefaultItem];
        result.push({
          label: [section0, section1],
          value: colors[i],
        });
      }
    }
  }
  result.push(DefaultItem2);
  return result;
};
var section2CustomSize = async (data, config) => {
  const { field, num, sizeRange } = config;
  const sectionType = config["section-type"];
  const result = [];
  const DefaultSectionItem = {
    label: "default",
    value: (sizeRange == null ? void 0 : sizeRange[0]) ?? 1,
  };
  if (!data || !num || !field || !sizeRange) return [DefaultSectionItem];
  if (sectionType) {
    const res = await geojsonStatisticQuery(data, {
      hasMinMax: sectionType === "average",
      columnName: field,
      segNum: sectionType === "natural" ? num : 0,
    });
    if (!res) return [DefaultSectionItem];
    const min = res.min;
    const max = res.max;
    const sizeStep = (sizeRange[1] - sizeRange[0]) / (num - 1);
    if (sectionType === "average") {
      if (typeof min !== "number" || typeof max !== "number")
        return [DefaultSectionItem];
      const step = (max - min) / num;
      for (let i = 0; i < num; i += 1) {
        result.push({
          label: [min + step * i, min + step * (i + 1)],
          value: sizeRange[0] + sizeStep * i,
        });
      }
    }
    if (sectionType === "natural") {
      for (let i = 0; i < num; i += 1) {
        const section0 = res.sections[i];
        const section1 = res.sections[i + 1];
        if (typeof section0 !== "number" || typeof section1 !== "number")
          return [DefaultSectionItem];
        result.push({
          label: [section0, section1],
          value: sizeRange[0] + sizeStep * i,
        });
      }
    }
    if (sectionType === "auto") {
      result.push(
        {
          label: min,
          value: sizeRange[0],
        },
        {
          label: max,
          value: sizeRange[1],
        },
      );
    }
  }
  result.push(DefaultSectionItem);
  return result;
};
var value2Custom = async (data, config) => {
  const { field, color: colors } = config;
  const result = [];
  const length = (colors == null ? void 0 : colors.length) ?? 0;
  if (field && colors && length > 0) {
    const res = await geojsonStatisticQuery(data, {
      hasMinMax: false,
      columnName: field,
      maxLen: 1e3,
    });
    if (!res) return [DefaultItem];
    const { values = [] } = res;
    for (let i = 0; i < values.length; i += 1) {
      result.push({
        label: values[i],
        value: colors[i % length],
      });
    }
    result.push(DefaultItem2);
    return result;
  }
  return [DefaultItem];
};
function custom2value(value, customConfig) {
  const { custom, normalization, default: defaultValue } = customConfig;
  if (!value) return defaultValue;
  if (normalization) {
    const { valueRange, normalRange } = normalization;
    const valueRangeSize = valueRange[1] - valueRange[0];
    const normalRangeSize = normalRange[1] - normalRange[0];
    const newValue =
      ((value - valueRange[0]) / valueRangeSize) * normalRangeSize +
      normalRange[0];
    return typeof newValue !== "number" ? defaultValue : newValue;
  }
  if (custom) {
    for (const item of custom) {
      const { label, value: val } = item;
      if (label instanceof Array && label[0] <= value && label[1] >= value) {
        return val;
      }
      if (label === value) return val;
    }
  }
  return defaultValue;
}
function getEntityValue(entity, field) {
  var _a;
  if (!field) return void 0;
  const property =
    (_a = entity.properties) == null
      ? void 0
      : _a.getValue(JulianDate_default.now());
  return property[field] ? String(property[field]) : "";
}
function loadImage(url, params) {
  let png = url;
  if (params) {
    const entries = Object.entries(params);
    png = url + "?";
    for (let i = 0; i < entries.length; i += 1) {
      if (i > 0) png += "&";
      png += entries[i][0] + "=" + entries[i][1];
    }
  }
  return new Promise((resolve) => {
    const img = new Image();
    img.src = png;
    img.crossOrigin = "Anonymous";
    img.onload = function () {
      resolve(img);
    };
  });
}
var image2canvas = (image, config) => {
  if (!config || !image) return void 0;
  const newCanvas = document.createElement("canvas");
  newCanvas.height = config.height;
  newCanvas.width = config.width;
  const context = newCanvas.getContext("2d");
  context == null
    ? void 0
    : context.drawImage(
        image,
        config.x,
        config.y,
        config.width,
        config.height,
        0,
        0,
        config.width,
        config.height,
      );
  return newCanvas;
};
var LineConfig2Style = async (data, jsonStyle) => {
  const { type, config } = jsonStyle;
  const style = {
    type: "line",
    paint: {},
  };
  const opacity = config.opacity;
  const commonPaint = {
    width: config["line-width"],
  };
  switch (type) {
    case "single":
      style.paint = {
        material: single2paintColor(config.color, opacity),
        ...commonPaint,
      };
      return style;
    case "section":
      const sectionCustom =
        config.custom ?? (await section2CustomColor(data, config));
      style.paint = {
        ...commonPaint,
      };
      style.custom = {
        material: {
          field: config.field,
          custom: transCustomColorItem(sectionCustom, opacity),
          default: single2paintColor(DefaultColor2, opacity),
        },
      };
      break;
    case "value":
      const valueCustom = config.custom ?? (await value2Custom(data, config));
      style.paint = {
        ...commonPaint,
      };
      style.custom = {
        material: {
          field: config.field,
          custom: transCustomColorItem(valueCustom, opacity),
          default: single2paintColor(DefaultColor2, opacity),
        },
      };
      break;
  }
  return style;
};
var getSpriteJson = (url, params = {}) => {
  return Resource_default.fetchJson({
    url,
    queryParameters: params,
  });
};
var MixConfig2Style = async (data, jsonStyle) => {
  var _a;
  const { config, sprite } = jsonStyle;
  const spriteOption = !sprite
    ? void 0
    : {
        spriteImage: await loadImage(sprite.url + ".png", sprite.params),
        json: await getSpriteJson(sprite.url + ".json", sprite.params),
      };
  const imageName = config.markerSymbol;
  const image =
    spriteOption && imageName
      ? (_a = image2canvas(
          spriteOption.spriteImage,
          spriteOption.json[imageName],
        )) == null
        ? void 0
        : _a.toDataURL()
      : void 0;
  const style = {
    type: "mix",
    paint: {
      ...config,
      fill: single2paintColor(config.fill),
      markerColor: single2paintColor(config.markerColor),
      markerSymbol: config["label-type"] === "icon" ? image : void 0,
      stroke: single2paintColor(config.stroke),
      clampToGround: true,
    },
  };
  return style;
};
var optionsCache = {};
var SpriteIcon = class {
  constructor(sprite) {
    this._ready = false;
    this.readyPromise = this.loadSprite(sprite).then((res) => {
      this._ready = true;
      return res;
    });
    this._cache = {};
  }
  get ready() {
    return this._ready;
  }
  get options() {
    return this._options;
  }
  async loadSprite(sprite) {
    if (!sprite) return void 0;
    const key = sprite.url + sprite.params;
    let options;
    if (optionsCache[key]) options = optionsCache[key];
    else {
      options = {
        spriteImage: await loadImage(
          sprite.url.replace(/(.*)\/sprite/, "$1/sprite.png"),
          sprite.params,
        ),
        json: await getSpriteJson(
          sprite.url.replace(/(.*)\/sprite/, "$1/sprite.json"),
          sprite.params,
        ),
      };
      optionsCache[key] = options;
    }
    this._options = options;
    return this._options;
  }
  getImageByName(name, color = "white") {
    var _a, _b;
    if (!name || !((_a = this._options) == null ? void 0 : _a.spriteImage)) {
      return void 0;
    }
    const key = name + color;
    if (this._cache[key]) return this._cache[key];
    else {
      const image =
        (_b = image2canvas(
          this._options.spriteImage,
          this._options.json[name],
        )) == null
          ? void 0
          : _b.toDataURL();
      this._cache[key] = image;
      return image;
    }
  }
};
var PointConfig2Style = async (data, jsonStyle) => {
  var _a;
  const { type, config } = jsonStyle;
  const style = {
    type: "point",
    cluster: type === "height" ? void 0 : jsonStyle.cluster,
  };
  const opacity = config.opacity;
  const commonPaint = {
    outlineWidth: config["circle-stroke-width"],
    outlineColor: single2paintColor(config["circle-stroke-color"], opacity),
  };
  let SpriteIcons;
  if (jsonStyle.sprite) {
    SpriteIcons = new SpriteIcon(jsonStyle.sprite);
    await SpriteIcons.readyPromise;
  }
  const ImageCustom =
    (_a = config.custom) == null
      ? void 0
      : _a.map((item) => ({
          label: item.label,
          value:
            SpriteIcons == null
              ? void 0
              : SpriteIcons.getImageByName(item.image),
        }));
  const labelSize = config["label-size"];
  const imageSize = labelSize + (config["circle-stroke-width"] ?? 0) * 2;
  switch (type) {
    case "single":
      if (config["label-type"] === "icon") {
        const imageName = config["icon-image"];
        const image =
          SpriteIcons == null ? void 0 : SpriteIcons.getImageByName(imageName);
        style.layout = {
          image,
          color: single2paintColor(config.color, opacity),
          width: imageSize,
          height: imageSize,
        };
      } else {
        style.paint = {
          color: single2paintColor(config.color, opacity),
          pixelSize: labelSize,
          ...commonPaint,
        };
      }
      break;
    case "section":
      const sectionCustom =
        config.custom ?? (await section2CustomColor(data, config));
      style.paint = {
        pixelSize: labelSize,
        ...commonPaint,
      };
      style.layout = {
        width: imageSize,
        height: imageSize,
      };
      style.custom = {
        color: {
          field: config.field,
          custom: transCustomColorItem(sectionCustom, opacity),
          default: single2paintColor(DefaultColor2, opacity),
        },
        image: {
          field: config.field,
          custom: ImageCustom,
        },
      };
      break;
    case "value":
      const valueCustom = config.custom ?? (await value2Custom(data, config));
      style.paint = {
        pixelSize: labelSize,
        ...commonPaint,
      };
      style.layout = {
        width: imageSize,
        height: imageSize,
      };
      style.custom = {
        color: {
          field: config.field,
          custom: transCustomColorItem(valueCustom, opacity),
          default: single2paintColor(DefaultColor2, opacity),
        },
        image: {
          field: config.field,
          custom: ImageCustom,
        },
      };
      break;
    case "bubble":
      const sectionType = config["section-type"];
      const bubbleColorCustom =
        config.custom ??
        (await section2CustomColor(data, {
          field: config.field,
          color: config.colors,
          "section-type": sectionType,
        }));
      const colorType = config["fill-type"];
      const strokeSize = config["circle-stroke-width"] ?? 0;
      style.paint = {
        ...commonPaint,
        color: single2paintColor(config.color, opacity),
      };
      const sizeCustom = await section2CustomSize(data, {
        field: config.field,
        num: config["section-num"],
        "section-type": sectionType,
        sizeRange: labelSize,
      });
      const sizeCustomOptions = {
        field: config.field,
        custom: sizeCustom.map((item) => ({
          ...item,
          value: item.value + strokeSize * 2,
        })),
      };
      const pixelSizeOptions = {
        field: config.field,
        custom: sizeCustom,
        default: (labelSize == null ? void 0 : labelSize[0]) ?? 5,
      };
      if (sectionType === "auto") {
        const valueRange = [sizeCustom[0].label, sizeCustom[1].label];
        sizeCustomOptions.normalization = {
          valueRange,
          normalRange: labelSize.map((size) => size + strokeSize * 2),
        };
        pixelSizeOptions.normalization = {
          valueRange,
          normalRange: labelSize,
        };
      }
      style.custom = {
        color:
          colorType === "multi" && sectionType !== "auto"
            ? {
                field: config.field,
                custom: transCustomColorItem(bubbleColorCustom, opacity),
                default: single2paintColor(DefaultColor2, opacity),
              }
            : void 0,
        image:
          colorType === "multi"
            ? {
                field: config.field,
                custom: ImageCustom,
              }
            : void 0,
        pixelSize: pixelSizeOptions,
        height: sizeCustomOptions,
        width: sizeCustomOptions,
      };
      break;
    case "height":
      const heightCustom =
        config.custom ?? (await section2CustomColor(data, config));
      const res = await geojsonStatisticQuery(data, {
        hasMinMax: true,
        columnName: config.field,
        segNum: 0,
      });
      style.cylinder = {
        topRadius: config["radius-size"],
        bottomRadius: config["radius-size"],
      };
      style.custom = {
        material: {
          field: config.field,
          custom: transCustomColorItem(heightCustom, opacity),
          default: single2paintColor(DefaultColor2, opacity),
        },
        length: {
          field: config.field,
          normalization: {
            valueRange: [
              (res == null ? void 0 : res.min) ?? 0,
              (res == null ? void 0 : res.max) ?? 0,
            ],
            normalRange: config["height-range"],
          },
          default: 100,
        },
      };
      break;
  }
  return style;
};
var PolygonConfig2Style = async (data, jsonStyle) => {
  var _a;
  const { type, config } = jsonStyle;
  const style = {
    type: "polygon",
    paint: {},
  };
  const opacity = config.opacity;
  const commonPaint = {
    outline: true,
    outlineColor: single2paintColor(config["outline-color"], opacity),
    outlineWidth: config["outline-width"],
  };
  switch (type) {
    case "single":
      style.paint = {
        material: single2paintColor(config.color, opacity),
        ...commonPaint,
      };
      return style;
    case "section":
      const sectionCustom =
        config.custom ?? (await section2CustomColor(data, config));
      style.paint = {
        ...commonPaint,
      };
      style.custom = {
        material: {
          field: config.field,
          custom: transCustomColorItem(sectionCustom, opacity),
          default: single2paintColor(DefaultColor2, opacity),
        },
      };
      break;
    case "value":
      const valueCustom = config.custom ?? (await value2Custom(data, config));
      style.paint = {
        ...commonPaint,
      };
      style.custom = {
        material: {
          field: config.field,
          custom: transCustomColorItem(valueCustom, opacity),
          default: single2paintColor(DefaultColor2, opacity),
        },
      };
      break;
    case "height":
      const heightCustom =
        config.custom ?? (await section2CustomColor(data, config));
      const res = await geojsonStatisticQuery(data, {
        hasMinMax: true,
        columnName: config.field,
        segNum: 0,
      });
      style.paint = {
        ...commonPaint,
      };
      style.custom = {
        material: {
          field: config.field,
          custom: transCustomColorItem(heightCustom, opacity),
          default: single2paintColor(DefaultColor2, opacity),
        },
        extrudedHeight: {
          field: config.field,
          normalization: {
            valueRange: [
              (res == null ? void 0 : res.min) ?? 0,
              (res == null ? void 0 : res.max) ?? 0,
            ],
            normalRange: config["height-range"],
          },
          default:
            ((_a = config["height-range"]) == null ? void 0 : _a[0]) ?? 0,
        },
      };
      break;
  }
  return style;
};
var symbolConfig2Style = (config) => {
  const style = {
    type: "label",
    paint: {
      text: config["text-field"] ? `{${config["text-field"]}}` : void 0,
      font: `${config["text-size"]}px ${config["text-font"]}`,
      fillColor: single2paintColor(config["text-color"]),
      outlineColor: single2paintColor(config["text-halo-color"]),
      outlineWidth: config["text-halo-width"],
      pixelOffset: new Cartesian2_default(
        config["text-offsetX"] ?? 0,
        config["text-offsetY"] ?? -10,
      ),
    },
  };
  return style;
};
var RenderConfig2Style = {
  polygon: PolygonConfig2Style,
  line: LineConfig2Style,
  point: PointConfig2Style,
  symbol: symbolConfig2Style,
  mix: MixConfig2Style,
};
var BillBuilder = class {
  constructor() {
    this._cache = {};
  }
  /**
   * Creates a pin with the specified text, color, and size.  The text will be sized to be as large as possible
   * while still being contained completely within the pin.
   *
   * @param {String} text The text to be stamped onto the pin.
   * @param {Color} color The color of the pin.
   * @param {Number} size The size of the pin, in pixels.
   * @returns {HTMLCanvasElement} The canvas element that represents the generated pin.
   */
  fromText(text, color, size) {
    if (!defined_default(text)) {
      throw new DeveloperError_default("text is required");
    }
    if (!defined_default(color)) {
      throw new DeveloperError_default("color is required");
    }
    if (!defined_default(size)) {
      throw new DeveloperError_default("size is required");
    }
    return createPin(void 0, text, color, size, this._cache);
  }
};
var colorScratch = new Color_default();
function drawArc(context2D, color, size) {
  context2D.save();
  context2D.scale(size / 24, size / 24);
  context2D.fillStyle = color.toCssColorString();
  context2D.strokeStyle = color.brighten(0.6, colorScratch).toCssColorString();
  context2D.arc(12, 12, 6, 0, Math.PI * 2, true);
  context2D.fill();
  context2D.lineWidth = 0.846;
  context2D.stroke();
  context2D.restore();
}
var stringifyScratch = new Array(4);
function createPin(url, label, color, size, cache) {
  stringifyScratch[0] = url;
  stringifyScratch[1] = label;
  stringifyScratch[2] = color;
  stringifyScratch[3] = size;
  const id = JSON.stringify(stringifyScratch);
  const item = cache[id];
  if (defined_default(item)) {
    return item;
  }
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const context2D = canvas.getContext("2d");
  if (context2D) {
    drawArc(context2D, color, size);
    context2D.font = "16px sans-serif";
    context2D.lineJoin = "round";
    context2D.textAlign = "center";
    context2D.textBaseline = "middle";
    context2D.strokeStyle = "black";
    context2D.lineWidth = 3;
    context2D.strokeText(label, size / 2, size / 2);
    context2D.fillStyle = "white";
    context2D.fillText(label, size / 2, size / 2);
  }
  cache[id] = canvas;
  return canvas;
}
var dataSourceRender = async (dataSource, style) => {
  const entities = dataSource.entities.values;
  const { label, paint, type, custom } = style;
  entities.map((entity) => {
    var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j;
    const customStyle = {};
    for (const k in custom) {
      if (custom[k]) {
        const config = custom[k];
        config.default =
          ((_b =
            (_a = config.custom) == null
              ? void 0
              : _a.find((item) => item.label === "default")) == null
            ? void 0
            : _b.value) ?? config.default;
        const entityVal = getEntityValue(entity, config.field);
        const value = custom2value(entityVal, config);
        customStyle[k] = value;
      }
    }
    switch (type) {
      case "point":
        entity.point = void 0;
        entity.billboard = void 0;
        entity.cylinder = void 0;
        if (
          ((_c = style.layout) == null ? void 0 : _c.image) ||
          customStyle.image
        ) {
          const billboardStyle = {
            ...style.layout,
            ...customStyle,
          };
          if (billboardStyle.image) {
            entity.billboard = new BillboardGraphics_default(billboardStyle);
          }
        } else {
          if (style.cylinder) {
            const { cylinder } = style;
            const length =
              ((customStyle == null ? void 0 : customStyle.length) ?? 1) * 1e3;
            entity.cylinder = new CylinderGraphics_default({
              ...cylinder,
              ...customStyle,
              length,
              heightReference: HeightReference_default.CLAMP_TO_GROUND,
              topRadius:
                ((cylinder == null ? void 0 : cylinder.topRadius) ?? 1) * 1e3,
              bottomRadius:
                ((cylinder == null ? void 0 : cylinder.bottomRadius) ?? 1) *
                1e3,
            });
          } else {
            entity.point = new PointGraphics_default({
              ...paint,
              ...customStyle,
            });
          }
        }
        break;
      case "line":
        entity.polygon = void 0;
        entity.polyline = new PolylineGraphics_default({
          positions: (_d = entity.polyline) == null ? void 0 : _d.positions,
          ...paint,
          ...customStyle,
          clampToGround: true,
          arcType: ArcType_default.RHUMB,
        });
        break;
      case "polygon":
        const height =
          customStyle == null ? void 0 : customStyle.extrudedHeight;
        entity.polygon = new PolygonGraphics_default({
          hierarchy: (_e = entity.polygon) == null ? void 0 : _e.hierarchy,
          ...paint,
          ...customStyle,
          extrudedHeight: height ? height * 1e3 : void 0,
          arcType: ArcType_default.RHUMB,
        });
        entity.polyline = new PolylineGraphics_default({
          positions:
            (_f = entity.polygon.hierarchy) == null
              ? void 0
              : _f._value.positions,
          width: paint.outlineWidth,
          material: paint.outlineColor,
          clampToGround: true,
          arcType: ArcType_default.RHUMB,
        });
        break;
      case "mix":
        if (entity.billboard) {
          if (paint.markerSymbol) {
            entity.point = void 0;
            entity.billboard.show = new ConstantProperty_default(true);
            entity.billboard = new BillboardGraphics_default({
              image: paint.markerSymbol,
              color: paint.markerColor,
              scale: (paint.markerSize ?? 5) / 5,
            });
          } else {
            entity.billboard.show = new ConstantProperty_default(false);
            entity.point = new PointGraphics_default({
              color: paint.markerColor,
              outlineColor: paint.stroke,
              outlineWidth: paint.strokeWidth,
              pixelSize: paint.markerSize,
            });
          }
        }
        entity.polyline = new PolylineGraphics_default({
          positions: (_g = entity.polyline) == null ? void 0 : _g.positions,
          material: paint.fill,
          width: paint.strokeWidth,
          clampToGround: true,
          arcType: ArcType_default.RHUMB,
        });
        if (entity.polygon) {
          entity.polygon = new PolygonGraphics_default({
            hierarchy: (_h = entity.polygon) == null ? void 0 : _h.hierarchy,
            material: paint.fill,
            arcType: ArcType_default.RHUMB,
          });
          entity.polyline = new PolylineGraphics_default({
            positions:
              (_i = entity.polygon.hierarchy) == null
                ? void 0
                : _i._value.positions,
            width: paint.strokeWidth,
            material: paint.stroke,
            clampToGround: true,
            arcType: ArcType_default.RHUMB,
          });
        }
        break;
    }
    if (label == null ? void 0 : label.paint.text) {
      entity.label = new LabelGraphics_default({
        font: `bold 20px Arial`,
        outlineWidth: 4,
        style: LabelStyle_default.FILL_AND_OUTLINE,
        pixelOffset: new Cartesian2_default(0, -10),
        scale: 1,
        scaleByDistance: new NearFarScalar_default(1, 0.85, 8e6, 0.75),
        ...label.paint,
        text:
          (_j = label.paint.text) == null
            ? void 0
            : _j.replace(
                /\{([^\{]*)\}/g,
                (match, p1) => getEntityValue(entity, p1) ?? "",
              ),
      });
    } else entity.label = void 0;
  });
  if (style.type === "point") {
    dataSourceCluster(dataSource, style.cluster);
  }
};
var renderGeoJson = async (dataSource, config) => {
  const { type, style } = config;
  if (!type || !style) return void 0;
  const data = dataSource.entities.values.map((item) => {
    var _a;
    return (_a = item.properties) == null
      ? void 0
      : _a.getValue(JulianDate_default.now());
  });
  const entityStyle = await RenderConfig2Style[type](data, style);
  entityStyle.label = style.symbol
    ? RenderConfig2Style.symbol(style.symbol)
    : void 0;
  if (entityStyle) await dataSourceRender(dataSource, entityStyle);
  return entityStyle;
};
var clusterEvent = (clusteredEntities, cluster, options = {}) => {
  const {
    alpha = 1,
    scale = 1,
    colorBar = [
      "#313695",
      "#4575b4",
      "#74add1",
      "#abd9e9",
      "#e0f3f8",
      "#ffffbf",
      "#fee090",
      "#fdae61",
      "#f46d43",
      "#d73027",
      "#a50026",
    ],
    maxNum = 1e3,
  } = options;
  cluster.billboard.show = true;
  cluster.label.show = false;
  cluster.billboard.id = cluster.label.id;
  cluster.billboard.verticalOrigin = VerticalOrigin_default.CENTER;
  const length = clusteredEntities.length;
  const numSize = length.toString().length;
  const helpNum = Math.pow(10, numSize - 1);
  if (length <= maxNum) {
    const num = numSize > 1 ? ~~(length / helpNum) * helpNum : length;
    cluster.billboard.image = new BillBuilder()
      .fromText(
        num >= 10 ? `${num}+` : String(length),
        Color_default.fromCssColorString(
          colorBar[Math.floor((length / maxNum) * colorBar.length)] ??
            colorBar[colorBar.length - 1],
        ),
        80 + (length / maxNum) * 100,
      )
      .toDataURL();
  } else {
    cluster.billboard.image = new BillBuilder()
      .fromText(
        `${length}`,
        Color_default.fromCssColorString(colorBar[colorBar.length - 1]),
        180,
      )
      .toDataURL();
  }
  cluster.billboard.color.alpha = alpha;
  cluster.billboard.scale = scale;
};
function dataSourceCluster(dataSource, options = {}) {
  const { enable = false, pixelRange = 80, minimumClusterSize = 2 } = options;
  dataSource.clustering.enabled = enable;
  dataSource.clustering.pixelRange = pixelRange;
  dataSource.clustering.minimumClusterSize = minimumClusterSize;
  dataSource.clustering.clusterEvent.removeEventListener(clusterEvent);
  if (enable)
    dataSource.clustering.clusterEvent.addEventListener(
      (clusteredEntities, cluster) =>
        clusterEvent(clusteredEntities, cluster, options),
    );
}
function updateEntityPosition(entity) {
  var _a, _b, _c;
  if (entity.polygon) {
    const center = getPositionsCenter(
      (_b = (_a = entity.polygon) == null ? void 0 : _a.hierarchy) == null
        ? void 0
        : _b.getValue(JulianDate_default.now()).positions,
    ).cartesian3;
    entity.position = new ConstantPositionProperty_default(center);
    return;
  }
  if (entity.polyline) {
    const positions =
      (_c = entity.polyline.positions) == null
        ? void 0
        : _c.getValue(JulianDate_default.now());
    const center = positions[Math.floor(positions.length / 2)];
    entity.position = new ConstantPositionProperty_default(center);
    return;
  }
}
function updateDataSourcePosition(dataSource) {
  const entities = dataSource.entities.values;
  for (let i = 0; i < entities.length; i += 1) {
    const entity = entities[i];
    updateEntityPosition(entity);
  }
}
var primitiveGeoJsonRender = async (primitiveLayer, style) => {
  const featureItems = [...primitiveLayer.featureItems];
  primitiveLayer.removeAllPrimitive();
  const { label, paint, type, custom } = style;
  let depthTest = void 0;
  featureItems.map((feature) => {
    var _a, _b, _c, _d, _e, _f, _g;
    const customStyle = {};
    for (const k in custom) {
      if (custom[k]) {
        const config = custom[k];
        config.default =
          ((_b =
            (_a = config.custom) == null
              ? void 0
              : _a.find((item) => item.label === "default")) == null
            ? void 0
            : _b.value) ?? config.default;
        const featureVal =
          (_c = feature.properties) == null ? void 0 : _c[config.field ?? ""];
        const value = custom2value(featureVal, config);
        customStyle[k] = value;
      }
    }
    const height = customStyle == null ? void 0 : customStyle.extrudedHeight;
    const extrudedHeight = height ? height * 1e3 : void 0;
    if (depthTest === void 0 && height) depthTest = true;
    switch (type) {
      case "point":
        if ((_d = style.layout) == null ? void 0 : _d.image) {
          primitiveLayer.addBillboard({
            ...feature,
            style: {
              ...style.layout,
              ...customStyle,
            },
          });
        }
        if (!((_e = style.layout) == null ? void 0 : _e.image)) {
          if (style.cylinder) {
            const { cylinder } = style;
            const cylinderStyle = {
              ...cylinder,
              ...customStyle,
            };
            primitiveLayer.addCircle({
              ...feature,
              style: {
                color: cylinderStyle.material,
                radius: (cylinderStyle.bottomRadius ?? 1) * 1e3,
                extrudedHeight: (cylinderStyle.length ?? 0) * 1e3,
              },
            });
          } else {
            primitiveLayer.addPoint({
              ...feature,
              style: {
                ...paint,
                ...customStyle,
              },
            });
          }
        }
        break;
      case "line":
        primitiveLayer.addPolyline({
          ...feature,
          style: {
            ...paint,
            ...customStyle,
            extrudedHeight,
          },
        });
        break;
      case "polygon":
        primitiveLayer.addPolygon({
          ...feature,
          style: {
            ...paint,
            ...customStyle,
            extrudedHeight,
          },
        });
        break;
      case "mix":
        if (feature.type === "Point" || feature.type === "Billboard") {
          if (paint.markerSymbol) {
            primitiveLayer.addBillboard({
              ...feature,
              style: {
                image: paint.markerSymbol,
                color: paint.markerColor,
                scale: (paint.markerSize ?? 5) / 5,
              },
            });
          } else {
            primitiveLayer.addPoint({
              ...feature,
              style: {
                color: paint.markerColor,
                outlineColor: paint.stroke,
                outlineWidth: paint.strokeWidth,
                pixelSize: paint.markerSize,
              },
            });
          }
        }
        if (feature.type === "Polygon") {
          primitiveLayer.addPolygon({
            ...feature,
            style: {
              material: paint.fill,
              outlineColor: paint.stroke,
              outlineWidth: paint.strokeWidth,
            },
          });
        }
        if (feature.type === "Polyline") {
          primitiveLayer.addPolyline({
            ...feature,
            style: {
              material: paint.fill,
              width: paint.strokeWidth,
            },
          });
        }
        break;
    }
    if (label == null ? void 0 : label.paint.text) {
      primitiveLayer.addLabel({
        type: "Label",
        position: (_f = feature.center) == null ? void 0 : _f.cartesian3,
        style: {
          font: `bold 20px Arial`,
          outlineWidth: 4,
          style: LabelStyle_default.FILL_AND_OUTLINE,
          pixelOffset: new Cartesian2_default(0, -10),
          scale: 1,
          scaleByDistance: new NearFarScalar_default(1, 0.85, 8e6, 0.75),
          ...label.paint,
          text:
            (_g = label.paint.text) == null
              ? void 0
              : _g.replace(/\{([^\{]*)\}/g, (match, p1) => {
                  var _a2;
                  return (
                    ((_a2 = feature.properties) == null ? void 0 : _a2[p1]) ??
                    ""
                  );
                }),
        },
      });
    }
  });
  primitiveLayer.reloadPrimitive(depthTest);
};
var renderPrimitiveGeoJson = async (primitiveLayer, config) => {
  const { type, style } = config;
  if (!type || !style) return;
  const data = primitiveLayer.featureItems
    .map((feature) => feature.properties)
    .filter((item) => item !== void 0);
  const entityStyle = await RenderConfig2Style[type](data, style);
  entityStyle.label = style.symbol
    ? RenderConfig2Style.symbol(style.symbol)
    : void 0;
  if (entityStyle) await primitiveGeoJsonRender(primitiveLayer, entityStyle);
  return entityStyle;
};

// node_modules/@cesium-extends/subscriber/dist/index.js
function uniqueId() {
  let _val = "";
  do {
    _val = Math.random().toString(36).slice(-8);
  } while (_val.length < 8);
  return _val;
}
var Subscriber = class {
  constructor(viewer, options = {}) {
    this._eventCollection = /* @__PURE__ */ Object.create(null);
    this._externalEventCollection = /* @__PURE__ */ Object.create({});
    this._eventTypeList = [
      "LEFT_DOWN",
      "LEFT_UP",
      "LEFT_CLICK",
      "LEFT_DOUBLE_CLICK",
      "RIGHT_DOWN",
      "RIGHT_UP",
      "RIGHT_CLICK",
      "MIDDLE_DOWN",
      "MIDDLE_UP",
      "MIDDLE_CLICK",
      "MOUSE_MOVE",
      "WHEEL",
      "PINCH_START",
      "PINCH_MOVE",
      "PINCH_END",
    ];
    this._enable = true;
    var _a, _b;
    this._viewer = viewer;
    this._handler = new ScreenSpaceEventHandler_default(
      options.element || this._viewer.canvas,
    );
    this._moveDebounce =
      (_a = options.pickResult) == null ? void 0 : _a.moveDebounce;
    this._enablePickResult =
      ((_b = options.pickResult) == null ? void 0 : _b.enable) ?? false;
    this._lastTime = /* @__PURE__ */ new Date().getTime();
    this._isDestroy = false;
    this._initListener();
  }
  /**
   * 是否被销毁
   */
  get isDestroy() {
    return this._isDestroy;
  }
  /** 是否执行监听回调 */
  get enable() {
    return this._enable;
  }
  set enable(val) {
    this._enable = val;
  }
  _initListener() {
    this._eventTypeList.forEach((type) => {
      this._eventCollection[type] = /* @__PURE__ */ new Map();
      this._externalEventCollection[type] = /* @__PURE__ */ new Map();
    });
  }
  _shouldUpdate(update = true) {
    if (!this._moveDebounce) return true;
    const timeNow = /* @__PURE__ */ new Date().getTime();
    if (timeNow - this._lastTime < this._moveDebounce) {
      return false;
    } else {
      if (update) this._lastTime = timeNow;
      return true;
    }
  }
  _eventRegister(eventType) {
    if (this._isDestroy) return;
    const eventCollection = this._eventCollection[eventType];
    const externalEventCollection = this._externalEventCollection[eventType];
    this._handler.setInputAction((movement) => {
      var _a;
      if (
        this._isDestroy ||
        !this._enable ||
        (eventType === "MOUSE_MOVE" && !this._shouldUpdate())
      )
        return;
      if (this._enablePickResult) {
        if (eventType === "MOUSE_MOVE" && movement.endPosition) {
          this._lastResult = this._viewer.scene.pick(movement.endPosition);
        } else if (movement.position) {
          this._lastResult = this._viewer.scene.pick(movement.position);
        }
      }
      if (externalEventCollection.size > 0) {
        const iterator = externalEventCollection.values();
        let val = iterator.next();
        while (!val.done) {
          val.value(movement, this._lastResult);
          val = iterator.next();
        }
      }
      if (movement.position || movement.endPosition) {
        const entity = (_a = this._lastResult) == null ? void 0 : _a.id;
        if (
          entity &&
          eventCollection.has(entity.id) &&
          typeof eventCollection.get(entity.id) === "function"
        ) {
          const func = eventCollection.get(entity.id);
          if (func) func(movement, entity);
        }
      }
    }, ScreenSpaceEventType_default[eventType]);
  }
  /**
   * @description 为Entity添加监听事件
   *
   * @event
   *
   * @param {Function} callback 需要相应的事件
   *
   * @param {EventType} eventType 事件类型
   */
  add(substances, callback, eventType) {
    if (this._isDestroy) return;
    if (
      this._eventCollection[eventType].size === 0 &&
      this._externalEventCollection[eventType].size === 0
    )
      this._eventRegister(eventType);
    const substancesArray = Array.isArray(substances)
      ? substances
      : [substances];
    for (const substance of substancesArray) {
      this._eventCollection[eventType].set(substance.id, callback);
    }
  }
  /**
   * @description 添加特定事件，与add不同在于该事件不会过滤Entity
   * @param callback 事件处理函数
   * @param eventType 事件类型
   * @return {string} Event Id  事件移除时需要提供事件ID
   */
  addExternal(callback, eventType) {
    if (this._isDestroy) return "";
    if (
      this._eventCollection[eventType].size === 0 &&
      this._externalEventCollection[eventType].size === 0
    )
      this._eventRegister(eventType);
    const eId = uniqueId();
    this._externalEventCollection[eventType].set(eId, callback);
    return eId;
  }
  /**
   *@description 移除指定Substance的相应事件
   * @param substances 需要移除事件的Substance
   * @param eventType 需要移除的时间类型
   */
  remove(substances, eventType) {
    if (this._isDestroy) return;
    const substancesArray = Array.isArray(substances)
      ? substances
      : [substances];
    for (const substance of substancesArray) {
      if (this._eventCollection[eventType].has(substance.id)) {
        this._eventCollection[eventType].delete(substance.id);
      }
    }
  }
  removeExternal(ids, eventType) {
    var _a;
    if (this._isDestroy) return;
    const idsArray = Array.isArray(ids) ? ids : [ids];
    for (const id of idsArray) {
      const type = eventType || this._searchExternal(id);
      if (
        type &&
        ((_a = this._externalEventCollection[type]) == null
          ? void 0
          : _a.has(id))
      ) {
        this._externalEventCollection[type].delete(id);
      }
    }
  }
  _searchExternal(id) {
    if (this._isDestroy) return;
    const types = Object.keys(this._externalEventCollection);
    for (const type of types) {
      const events = this._externalEventCollection[type];
      if (events.has(id)) return type;
    }
    return;
  }
  removeNative(viewer, eventType) {
    viewer.screenSpaceEventHandler.removeInputAction(
      this.convertCesiumEventType(eventType),
    );
  }
  convertCesiumEventType(subscriberEventType) {
    return ScreenSpaceEventType_default[subscriberEventType];
  }
  destroy() {
    this._isDestroy = true;
    this._handler.destroy();
  }
};

// node_modules/@cesium-extends/common/dist/index.js
var DomUtil = class {
  /**
   * Creates an HTML element with `tagName`, sets its class to `className`, and optionally appends it to `container` element.
   * @param tagName
   * @param className
   * @param container
   * @returns {HTMLElement}
   */
  static create(tagName, className, container = null) {
    const el = document.createElement(tagName);
    el.className = className || "";
    if (container) {
      container.appendChild(el);
    }
    return el;
  }
  /**
   * Parses string to Dom
   * @param domStr
   * @param withWrapper
   * @param className
   * @returns {HTMLDivElement}
   */
  static parseDom(domStr, className) {
    const el = document.createElement("div");
    el.className = className || "";
    el.innerHTML = domStr;
    return el;
  }
};
var Widget = class {
  constructor(viewer, wrapper) {
    this._viewer = viewer;
    this._wrapper = wrapper;
    this._ready = false;
    this._enabled = false;
  }
  set enabled(enabled) {
    this._enabled = enabled;
    if (this._enableHook) this._enableHook();
  }
  get enabled() {
    return this._enabled;
  }
  get ready() {
    return this._ready;
  }
  /**
   * mount content
   */
  _mountContent() {}
  /**
   * binds event
   */
  _bindEvent() {}
  /**
   * Unbinds event
   */
  _unbindEvent() {}
  /**
   * When enable modifies the hook executed, the subclass copies it as required
   * @private
   */
  _enableHook() {
    if (!this._ready) this._mountContent();
    if (this._enabled) {
      if (!this._wrapper.parentNode)
        this._viewer.container.appendChild(this._wrapper);
      this._bindEvent();
    } else {
      this._unbindEvent();
      if (this._wrapper.parentNode)
        this._viewer.container.removeChild(this._wrapper);
    }
  }
  /**
   * Setting widget content
   * @param content
   * @returns {Widget}
   */
  setContent(content) {
    if (content && typeof content === "string") {
      this._wrapper.innerHTML = content;
    } else if (content && content instanceof Element) {
      while (this._wrapper.hasChildNodes()) {
        if (this._wrapper.firstChild)
          this._wrapper.removeChild(this._wrapper.firstChild);
      }
      this._wrapper.appendChild(content);
    }
    return this;
  }
  /**
   * hide widget
   */
  hide() {
    if (this._wrapper) this._wrapper.style.display = "none";
  }
  /**
   * show widget
   */
  show() {
    if (this._wrapper) this._wrapper.style.display = "block";
  }
  destroy() {
    this.enabled = false;
    this._ready = false;
  }
};

// node_modules/@cesium-extends/tooltip/dist/index.js
var e = [];
var t = [];
function n(n4, r) {
  if (n4 && "undefined" != typeof document) {
    var a,
      s = true === r.prepend ? "prepend" : "append",
      d = true === r.singleTag,
      i =
        "string" == typeof r.container
          ? document.querySelector(r.container)
          : document.getElementsByTagName("head")[0];
    if (d) {
      var u = e.indexOf(i);
      -1 === u && ((u = e.push(i) - 1), (t[u] = {})),
        (a = t[u] && t[u][s] ? t[u][s] : (t[u][s] = c()));
    } else a = c();
    65279 === n4.charCodeAt(0) && (n4 = n4.substring(1)),
      a.styleSheet
        ? (a.styleSheet.cssText += n4)
        : a.appendChild(document.createTextNode(n4));
  }
  function c() {
    var e4 = document.createElement("style");
    if ((e4.setAttribute("type", "text/css"), r.attributes))
      for (var t4 = Object.keys(r.attributes), n5 = 0; n5 < t4.length; n5++)
        e4.setAttribute(t4[n5], r.attributes[t4[n5]]);
    var a2 = "prepend" === s ? "afterbegin" : "beforeend";
    return i.insertAdjacentElement(a2, e4), e4;
  }
}
var css =
  '.cesium-tool-tip{background:rgba(0,0,0,.6);border-radius:4px;color:#fff;left:0;line-height:30px;min-height:30px;min-width:100px;padding:0 10px;pointer-events:none;position:absolute;top:0;visibility:hidden;z-index:-1}.cesium-tool-tip:before{border-bottom:10px solid transparent;border-right:10px solid rgba(0,0,0,.6);border-top:10px solid transparent;content:"";display:block;left:-10px;pointer-events:none;position:absolute;top:calc(50% - 10px)}';
n(css, {});
var Tooltip = class extends Widget {
  /**
   * Cesium tooptip
   * @param viewer
   */
  constructor(viewer, options = {}) {
    super(viewer, DomUtil.create("div", "cesium-tool-tip"));
    this._offset = options.offset ?? [0, 0];
    this._content = options.content ?? "";
  }
  set content(val) {
    if (!this.enabled) this.enabled = true;
    this._content = val;
    this.setContent(val);
    this.show();
  }
  get content() {
    return this._content;
  }
  /**
   *
   * @param {Cartesian2} windowCoord
   */
  _updateWindowCoord(windowCoord) {
    const x = windowCoord.x + 20 + this._offset[0];
    const y = windowCoord.y - this._wrapper.offsetHeight / 2 + this._offset[1];
    this._wrapper.style.cssText = `
    visibility:visible;
    z-index:1;
    transform:translate3d(${Math.round(x)}px,${Math.round(y)}px, 0);
    `;
  }
  /**
   * @param windowPosition
   * @param content
   * @returns {Tooltip}
   */
  showAt(windowPosition, content) {
    if (!this._enabled) {
      return this;
    }
    if (windowPosition) this._updateWindowCoord(windowPosition);
    this.setContent(content);
    return this;
  }
};
var MouseTooltip = class extends Tooltip {
  constructor(viewer, options = {}) {
    super(viewer, options);
    this._destroyed = false;
    this._handler = new ScreenSpaceEventHandler_default(viewer.scene.canvas);
    this.enabled = true;
    this.showAt(new Cartesian2_default(0, 0), this.content);
  }
  get destroyed() {
    return this._destroyed;
  }
  /**
   * 显示tooltip
   */
  show() {
    if (this._destroyed) return;
    super.show();
    this._handler.setInputAction((movement) => {
      const { endPosition } = movement;
      if (endPosition) {
        const ray = this._viewer.camera.getPickRay(endPosition);
        if (!ray) return;
        const cartesian = this._viewer.scene.globe.pick(
          ray,
          this._viewer.scene,
        );
        if (cartesian) this._updateWindowCoord(endPosition);
      }
    }, ScreenSpaceEventType_default.MOUSE_MOVE);
  }
  /**
   * 隐藏tooltip
   */
  hide() {
    if (this._destroyed) return;
    super.hide();
    this._handler.removeInputAction(ScreenSpaceEventType_default.MOUSE_MOVE);
  }
  destroy() {
    this.enabled = false;
    if (!this._handler.isDestroyed()) {
      this._handler.destroy();
    }
    this._destroyed = true;
  }
};

// node_modules/@cesium-extends/drawer/dist/index.js
var Painter = class {
  constructor(options) {
    this._activeShapePoints = [];
    this._breakPointEntities = [];
    this._addedEntitys = [];
    this._viewer = options.viewer;
    this._terrain = options.terrain;
    this._model = options.model;
  }
  /**
   * 将entity添加到视图
   * @param {Entity | Entity.ConstructorOptions} entity entity实体或者构造参数
   * @returns {Entity} entity
   */
  addView(entity) {
    const newEntity = this._viewer.entities.add(entity);
    this._viewer.scene.requestRender();
    this._addedEntitys.push(newEntity);
    return newEntity;
  }
  /**
   * 移除entity
   * @param {Entity} entity entity实体
   * @returns {boolean} 是否移除成功
   */
  removeEntity(entity) {
    this._addedEntitys = this._addedEntitys.filter((item) => item !== entity);
    const bool = this._viewer.entities.remove(entity);
    this._viewer.scene.requestRender();
    return bool;
  }
  createPoint(worldPosition, options) {
    var _a;
    return new Entity_default({
      position: worldPosition,
      point: {
        ...((_a = defaultOptions.dynamicGraphicsOptions) == null
          ? void 0
          : _a.POINT),
        ...options,
      },
    });
  }
  pickCartesian3(position) {
    if (this._model) {
      return this._viewer.scene.pickPosition(position);
    }
    if (this._terrain) {
      const ray = this._viewer.camera.getPickRay(position);
      if (ray) return this._viewer.scene.globe.pick(ray, this._viewer.scene);
    } else {
      return this._viewer.camera.pickEllipsoid(position);
    }
    return void 0;
  }
  /**
   * 重置绘画结果，清空间断点和动态图形
   */
  reset() {
    if (this._dynamicShapeEntity) {
      this._viewer.entities.remove(this._dynamicShapeEntity);
      this._dynamicShapeEntity = void 0;
    }
    while (this._breakPointEntities.length) {
      const entity = this._breakPointEntities.pop();
      if (entity) this._viewer.entities.remove(entity);
    }
    this._activeShapePoints = [];
  }
  clear() {
    this.reset();
    while (this._addedEntitys.length) {
      const entity = this._addedEntitys.pop();
      if (entity) this._viewer.entities.remove(entity);
    }
  }
};
var BasicGraphices = class {
  /**
   *
   * @param painter
   * @param options
   * @param flag
   */
  constructor(painter, options = {}) {
    this._lastClickPosition = new Cartesian2_default(
      Number.POSITIVE_INFINITY,
      Number.POSITIVE_INFINITY,
    );
    this._mouseDelta = 10;
    this.dynamicOptions = {};
    this.painter = painter;
    this._terrain = painter._terrain;
    this.finalOptions = options.finalOptions ?? {};
    this.dynamicOptions = options.dynamicOptions ?? {};
    this.sameStyle = options.sameStyle ?? false;
    this._onPointsChange = options.onPointsChange;
    this._onEnd = options.onEnd;
  }
  _dropPoint(move, createShape) {
    if (!move.position) return;
    const earthPosition = this.painter.pickCartesian3(move.position);
    if (!earthPosition || !defined_default(earthPosition)) return;
    if (
      this._lastClickPosition &&
      Cartesian2_default.magnitude(
        Cartesian2_default.subtract(this._lastClickPosition, move.position, {}),
      ) < this._mouseDelta
    )
      return;
    if (!this.painter._activeShapePoints.length) {
      this.dynamicUpdate(earthPosition, createShape);
    }
    this.SetBreakpoint(earthPosition);
    Cartesian2_default.clone(move.position, this._lastClickPosition);
  }
  moving(event) {
    this._moving(event);
  }
  _moving(event) {
    if (!event.endPosition || this.painter._activeShapePoints.length === 0)
      return;
    const earthPosition = this.painter.pickCartesian3(event.endPosition);
    if (earthPosition && defined_default(earthPosition)) {
      this.painter._activeShapePoints.pop();
      this.painter._activeShapePoints.push(earthPosition);
      if (this._onPointsChange)
        this._onPointsChange([...this.painter._activeShapePoints]);
    }
    this.painter._viewer.scene.requestRender();
  }
  _playOff(createShape) {
    this.painter._activeShapePoints.pop();
    if (this._onPointsChange)
      this._onPointsChange([...this.painter._activeShapePoints]);
    this.result = createShape(this.painter._activeShapePoints);
    if (this._onEnd)
      this._onEnd(this.result, [...this.painter._activeShapePoints]);
    this.painter.reset();
    this._lastClickPosition = new Cartesian2_default(
      Number.POSITIVE_INFINITY,
      Number.POSITIVE_INFINITY,
    );
    return this.result;
  }
  _cancel(createShape) {
    this.painter._activeShapePoints.pop();
    if (this._onPointsChange)
      this._onPointsChange([...this.painter._activeShapePoints]);
    this.result = createShape(this.painter._activeShapePoints);
    const entity = this.painter._breakPointEntities.pop();
    if (entity) this.painter.removeEntity(entity);
  }
  SetBreakpoint(earthPosition) {
    this.painter._activeShapePoints.push(earthPosition);
    if (this._onPointsChange)
      this._onPointsChange([...this.painter._activeShapePoints]);
    const $point = this.painter.createPoint(earthPosition);
    this.painter._breakPointEntities.push($point);
    this.painter.addView($point);
  }
  /**
   * 将新的点添加到动态数组中
   * @param {Cartesian3} earthPosition
   * @param {CreateFunc} createShape
   */
  dynamicUpdate(earthPosition, createShape) {
    this.painter._activeShapePoints.push(earthPosition);
    const dynamicPositions = new CallbackProperty_default(() => {
      return this.painter._activeShapePoints;
    }, false);
    this.painter._dynamicShapeEntity = createShape(dynamicPositions, true);
    this.painter.addView(this.painter._dynamicShapeEntity);
    return void 0;
  }
};
var Circle = class extends BasicGraphices {
  dropPoint(move) {
    this._dropPoint(move, this.createShape.bind(this));
  }
  playOff() {
    return this._playOff(this.createShape.bind(this));
  }
  cancel() {
    this._cancel(this.createShape.bind(this));
  }
  createShape(hierarchy, isDynamic = false) {
    const target = Array.isArray(hierarchy)
      ? hierarchy
      : hierarchy.getValue(JulianDate_default.now());
    const ellipse = Object.assign(
      {},
      isDynamic && !this.sameStyle ? this.dynamicOptions : this.finalOptions,
      {
        semiMinorAxis: new CallbackProperty_default(function () {
          const radius = Math.sqrt(
            Math.pow(target[0].x - target[target.length - 1].x, 2) +
              Math.pow(target[0].y - target[target.length - 1].y, 2),
          );
          return radius || radius + 1;
        }, false),
        semiMajorAxis: new CallbackProperty_default(function () {
          const radius = Math.sqrt(
            Math.pow(target[0].x - target[target.length - 1].x, 2) +
              Math.pow(target[0].y - target[target.length - 1].y, 2),
          );
          return radius || radius + 1;
        }, false),
        classificationType: this.painter._model
          ? ClassificationType_default.CESIUM_3D_TILE
          : void 0,
      },
    );
    const position = this.painter._activeShapePoints[0];
    return new Entity_default({ position, ellipse });
  }
};
var Line = class extends BasicGraphices {
  dropPoint(event) {
    this._dropPoint(event, this.createShape.bind(this));
  }
  playOff() {
    return this._playOff(this.createShape.bind(this));
  }
  cancel() {
    this._cancel(this.createShape.bind(this));
  }
  createShape(positions, isDynamic = false) {
    const polyline = Object.assign(
      {},
      isDynamic && !this.sameStyle ? this.dynamicOptions : this.finalOptions,
      {
        positions,
        arcType: ArcType_default.RHUMB,
        classificationType: this.painter._model
          ? ClassificationType_default.CESIUM_3D_TILE
          : void 0,
      },
    );
    return new Entity_default({ polyline });
  }
};
var Point = class extends BasicGraphices {
  dropPoint(event) {
    if (!event.position) return;
    const earthPosition = this.painter.pickCartesian3(event.position);
    if (earthPosition && defined_default(earthPosition))
      this.result = this.createDynamicShape(earthPosition);
  }
  moving() {
    return void 0;
  }
  playOff() {
    this.painter.reset();
    return this.result;
  }
  cancel() {
    this.painter.reset();
    return void 0;
  }
  createDynamicShape(position) {
    const point = Object.assign({}, this.finalOptions);
    return new Entity_default({ position, point });
  }
};
var Polygon = class extends BasicGraphices {
  dropPoint(event) {
    if (!event.position) return;
    const earthPosition = this.painter.pickCartesian3(event.position);
    if (earthPosition && defined_default(earthPosition)) {
      if (!this.painter._activeShapePoints.length) {
        this.painter._activeShapePoints.push(earthPosition);
        const dynamicPositions = new CallbackProperty_default(
          () => new PolygonHierarchy_default(this.painter._activeShapePoints),
          false,
        );
        this.painter._dynamicShapeEntity = this.painter.addView(
          this.createShape(dynamicPositions, true),
        );
      }
      this.SetBreakpoint(earthPosition);
    }
  }
  playOff() {
    this._cancel(this.createShape.bind(this));
    return this._playOff(this.createShape.bind(this));
  }
  cancel() {
    this._cancel(this.createShape.bind(this));
  }
  createShape(hierarchy, isDynamic = false) {
    const options =
      isDynamic && !this.sameStyle ? this.dynamicOptions : this.finalOptions;
    const polygon2 = Object.assign({}, options, {
      hierarchy: Array.isArray(hierarchy)
        ? new PolygonHierarchy_default(hierarchy)
        : hierarchy,
      arcType: ArcType_default.RHUMB,
      classificationType: this.painter._model
        ? ClassificationType_default.CESIUM_3D_TILE
        : void 0,
    });
    const polyline = {
      width: options.outlineWidth,
      material: options.outlineColor,
      positions: Array.isArray(hierarchy)
        ? [...hierarchy, hierarchy[0]]
        : new CallbackProperty_default(() => {
            return [
              ...this.painter._activeShapePoints,
              this.painter._activeShapePoints[0],
            ];
          }, false),
      clampToGround: true,
      arcType: ArcType_default.RHUMB,
      classificationType: this.painter._model
        ? ClassificationType_default.CESIUM_3D_TILE
        : void 0,
    };
    return new Entity_default({ polygon: polygon2, polyline });
  }
};
var Rectangle = class extends BasicGraphices {
  dropPoint(move) {
    this._dropPoint(move, this.createShape.bind(this));
  }
  playOff() {
    var _a, _b;
    this.painter._activeShapePoints.pop();
    if (this._onPointsChange)
      this._onPointsChange([...this.painter._activeShapePoints]);
    this.result = this.createShape(this.painter._activeShapePoints);
    const rect =
      (_b = (_a = this.result.rectangle) == null ? void 0 : _a.coordinates) ==
      null
        ? void 0
        : _b.getValue(new JulianDate_default());
    const { west, east, north, south } = rect;
    const positions = [
      [west, north],
      [east, north],
      [east, south],
      [west, south],
    ].map((pos) => Cartesian3_default.fromRadians(pos[0], pos[1], 0));
    if (this._onEnd) this._onEnd(this.result, positions);
    this.painter.reset();
    this._lastClickPosition = new Cartesian2_default(
      Number.POSITIVE_INFINITY,
      Number.POSITIVE_INFINITY,
    );
    return this.result;
  }
  cancel() {
    this._cancel(this.createShape.bind(this));
  }
  createShape(hierarchy, isDynamic = false) {
    const target = Array.isArray(hierarchy)
      ? hierarchy
      : hierarchy.getValue(JulianDate_default.now());
    const rectangle = Object.assign(
      {},
      isDynamic && !this.sameStyle ? this.dynamicOptions : this.finalOptions,
      {
        coordinates: new CallbackProperty_default(function () {
          const obj = Rectangle_default.fromCartesianArray(target);
          return obj;
        }, false),
      },
    );
    return new Entity_default({ rectangle });
  }
};
var defaultOptions = {
  terrain: false,
  model: false,
  operateType: {
    START: "LEFT_CLICK",
    MOVING: "MOUSE_MOVE",
    CANCEL: "RIGHT_CLICK",
    END: "LEFT_DOUBLE_CLICK",
  },
  /**
   * 图形勾画时的Entity样式
   */
  dynamicGraphicsOptions: {
    POLYLINE: {
      clampToGround: true,
      width: 2,
      material: Color_default.YELLOW,
    },
    POLYGON: {
      outlineColor: Color_default.YELLOW,
      outlineWidth: 2,
      material: Color_default.DARKTURQUOISE.withAlpha(0.5),
    },
    POINT: {
      color: Color_default.BLUE,
      pixelSize: 8,
      outlineColor: Color_default.WHITE,
      outlineWidth: 1,
    },
    RECTANGLE: {
      material: Color_default.YELLOW.withAlpha(0.5),
    },
    CIRCLE: {
      material: Color_default.YELLOW.withAlpha(0.5),
      outline: true,
    },
  },
  sameStyle: true,
  tips: {
    init: "Click to draw",
    start:
      "LeftClick to add a point, rightClick remove point, doubleClick end drawing",
    end: "",
  },
};
var Drawer = class {
  constructor(viewer, options) {
    this._events = [];
    this.$AddedInstance = [];
    this._option = defaultValue_default(options, {});
    if (!viewer) throw new Error("请输入Viewer对象！");
    this._operateType = {
      ...defaultOptions.operateType,
      ...(options == null ? void 0 : options.operateType),
    };
    this._viewer = viewer;
    this._terrain = defaultValue_default(
      this._option.terrain,
      defaultOptions.terrain,
    );
    this._model = defaultValue_default(
      this._option.model,
      defaultOptions.model,
    );
    this._action = this._option.action;
    this._tips = {
      ...defaultOptions.tips,
      ...(options == null ? void 0 : options.tips),
    };
    if (this._terrain && !this._viewer.scene.pickPositionSupported) {
      console.warn(
        "浏览器不支持 pickPosition属性，无法在有地形的情况下正确选点",
      );
      this._terrain = false;
    }
    this._subscriber = new Subscriber(this._viewer);
    this.mouseTooltip = new MouseTooltip(viewer);
    this.mouseTooltip.enabled = false;
    this._status = "INIT";
  }
  get status() {
    return this._status;
  }
  get operateType() {
    return this._operateType;
  }
  get isDestroyed() {
    return this._status === "DESTROY";
  }
  /**
   * @param finalOptions
   * @param dynamicOptions
   */
  _initPainter(options) {
    const painterOptions = {
      viewer: this._viewer,
      terrain: this._terrain,
      model: this._model,
    };
    this._painter = new Painter(painterOptions);
    if (this._type === "POLYGON") {
      this._typeClass = new Polygon(this._painter, options);
    } else if (this._type === "POLYLINE") {
      this._typeClass = new Line(this._painter, options);
    } else if (this._type === "POINT") {
      this._typeClass = new Point(this._painter, options);
    } else if (this._type === "CIRCLE") {
      this._typeClass = new Circle(this._painter, options);
    } else if (this._type === "RECTANGLE") {
      this._typeClass = new Rectangle(this._painter, options);
    }
    this._dropPoint = this._typeClass.dropPoint.bind(this._typeClass);
    this._moving = this._typeClass.moving.bind(this._typeClass);
    this._cancel = this._typeClass.cancel.bind(this._typeClass);
    this._playOff = this._typeClass.playOff.bind(this._typeClass);
  }
  _updateTips() {
    if (!this._painter) return;
    if (this._status === "INIT" || this._status === "DESTROY") {
      this.mouseTooltip.enabled = false;
      return;
    }
    if (this._status === "PAUSE") {
      this.mouseTooltip.content = this._tips.end;
      if (this._once === true) this.mouseTooltip.enabled = false;
      return;
    }
    if (this._painter._breakPointEntities.length === 0) {
      this.mouseTooltip.content = this._tips.init;
    } else {
      this.mouseTooltip.content = this._tips.start;
    }
  }
  /**
   * @desc 绘制函数,
   * @param config 绘制配置，可以通过定义options直接改写结果而不再填第二个参数
   * @param overrideFunc Entity 重写函数，用于重写绘制结果，如果 overrideFunc返回一个Entity,则将该Entity添加到Viewer中，否则结束函数无操作
   * @returns
   */
  start(config, overrideFunc = (action, entity) => entity) {
    config = defaultValue_default(config, {});
    this._once = defaultValue_default(config.once, true);
    this._oneInstance = defaultValue_default(config.oneInstance, false);
    if (!this._isSupport(config.type)) {
      throw new Error(`the type '${config.type}' is not support`);
    }
    this._type = config.type;
    const defaultOpts = defaultOptions.dynamicGraphicsOptions[this._type];
    this._initPainter({
      finalOptions: {
        ...defaultOpts,
        ...config.finalOptions,
      },
      dynamicOptions: {
        ...defaultOpts,
        ...config.dynamicOptions,
      },
      sameStyle: this._sameStyle,
      onEnd: config.onEnd,
      onPointsChange: config.onPointsChange,
    });
    if (this._status === "START") return;
    this._status = "START";
    this._viewer.canvas.style.cursor = "crosshair";
    this._updateTips();
    let isStartDraw = false;
    const startId = this._subscriber.addExternal((move) => {
      var _a, _b;
      if (this._oneInstance && this.$Instance) {
        this._viewer.entities.remove(this.$Instance);
        this.$AddedInstance = [];
      }
      this._dropPoint(move);
      if (this._action) this._action(this._operateType.START, move);
      if (this._type === "POINT") {
        this._complete(overrideFunc);
        isStartDraw = false;
        const positions =
          (_b = (_a = this.$Instance) == null ? void 0 : _a.position) == null
            ? void 0
            : _b.getValue(new JulianDate_default());
        if (config.onEnd && this.$Instance && positions)
          config.onEnd(this.$Instance, [positions]);
      }
      this._updateTips();
      setTimeout(() => {
        isStartDraw = true;
      }, 100);
    }, this._operateType.START);
    const moveId = this._subscriber.addExternal((move) => {
      this._viewer.canvas.style.cursor = "crosshair";
      if (!isStartDraw) return;
      this._moving(move);
      if (this._action) this._action(this._operateType.MOVING, move);
    }, this._operateType.MOVING);
    const cancelId = this._subscriber.addExternal((move) => {
      if (!isStartDraw) return;
      this._cancel(move);
      this._updateTips();
      if (this._action) this._action(this._operateType.CANCEL, move);
    }, this._operateType.CANCEL);
    const endId = this._subscriber.addExternal((move) => {
      if (!isStartDraw) return;
      this._playOff(move);
      if (this._action) this._action(this._operateType.END, move);
      if (this._type === "POINT") return;
      this._complete(overrideFunc);
      this._updateTips();
      isStartDraw = false;
    }, this._operateType.END);
    this._events = [startId, moveId, cancelId, endId];
  }
  _complete(override) {
    if (this._once) this.pause();
    this.$Instance = override.call(
      this,
      this._operateType.END,
      this._typeClass.result,
    );
    if (this.$Instance instanceof Entity_default) {
      this._viewer.entities.add(this.$Instance);
      this.$AddedInstance.push(this.$Instance);
    }
    this._viewer.canvas.style.cursor = "default";
  }
  _isSupport(type) {
    return ["POLYGON", "POLYLINE", "POINT", "CIRCLE", "RECTANGLE"].includes(
      type,
    );
  }
  reset() {
    var _a;
    this.pause();
    this._status = "INIT";
    (_a = this._painter) == null ? void 0 : _a.clear();
    this.$AddedInstance.map((entity) => {
      this._viewer.entities.remove(entity);
    });
    this.$AddedInstance = [];
    this._viewer.scene.requestRender();
  }
  pause() {
    this._status = "PAUSE";
    this._updateTips();
    this._subscriber.removeExternal(this._events);
    this._events = [];
    this._viewer.canvas.style.cursor = "default";
  }
  destroy() {
    this._status = "DESTROY";
    this.reset();
    this.mouseTooltip.destroy();
    this._subscriber.destroy();
  }
};

// node_modules/@cesium-extends/measure/dist/index.js
function pickCartesian3(viewer, position) {
  const ray = viewer.camera.getPickRay(position);
  if (ray) return viewer.scene.globe.pick(ray, viewer.scene);
  return void 0;
}
function getBounds(points) {
  const left = Math.min(...points.map((item) => item.x));
  const right = Math.max(...points.map((item) => item.x));
  const top = Math.max(...points.map((item) => item.y));
  const bottom = Math.min(...points.map((item) => item.y));
  const bounds = [left, top, right, bottom];
  return bounds;
}
function formatLength(length, unitedLength, unit) {
  if (length < 1e3) {
    return length + "meters";
  }
  return unitedLength + unit;
}
function formatArea(area2, unitedArea, unit) {
  if (area2 < 1e6) {
    return area2 + " square meters ";
  }
  return unitedArea + " square " + unit;
}
function mean(array) {
  return (
    array.reduce((accumulator, currentValue) => accumulator + currentValue, 0) /
    array.length
  );
}
var DefaultOptions2 = {
  labelStyle: {
    font: `bold 20px Arial`,
    fillColor: Color_default.WHITE,
    backgroundColor: new Color_default(0.165, 0.165, 0.165, 0.8),
    backgroundPadding: new Cartesian2_default(4, 4),
    outlineWidth: 4,
    style: LabelStyle_default.FILL_AND_OUTLINE,
    pixelOffset: new Cartesian2_default(4, 0),
    scale: 1,
    scaleByDistance: new NearFarScalar_default(1, 0.85, 8e6, 0.75),
    heightReference: HeightReference_default.CLAMP_TO_GROUND,
  },
};
var Measure = class {
  /**
   * 量算工具
   * @param viewer
   * @param {MeasureOptions['locale']} [options.locale] 绘制时的提示信息
   */
  constructor(viewer, options = {}) {
    if (!viewer) throw new Error("undefined viewer");
    this._viewer = viewer;
    this._labelStyle = {
      ...DefaultOptions2.labelStyle,
      ...options.labelStyle,
    };
    this._units = options.units ?? "kilometers";
    this._onEnd = options.onEnd;
    this._locale = {
      area: "Area",
      start: "start",
      total: "Total",
      formatLength,
      formatArea,
      ...options.locale,
    };
    this.mouseTooltip = new MouseTooltip(viewer);
    this.mouseTooltip.hide();
    this.drawer = new Drawer(viewer, {
      sameStyle: true,
      terrain: true,
      ...options.drawerOptions,
    });
    this._labels = new LabelCollection_default({
      scene: this._viewer.scene,
    });
    this._viewer.scene.primitives.add(this._labels);
    this._status = "INIT";
  }
  /**
   * @return {boolean} 返回量算工具是否已销毁
   */
  get destroyed() {
    return this._status === "DESTROY";
  }
  /**
   * 根据传入的坐标信息更新标签
   * @param {Cartesian3[]} positions
   */
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  _updateLabelFunc(positions) {}
  _cartesian2Lonlat(positions) {
    return positions.map((pos) => {
      const cartographic =
        this._viewer.scene.globe.ellipsoid.cartesianToCartographic(pos);
      const lon = +Math_default.toDegrees(cartographic.longitude);
      const lat = +Math_default.toDegrees(cartographic.latitude);
      return [lon, lat];
    });
  }
  start() {}
  /**
   * 开始绘制
   * @param {string} type 绘制图形类型
   * @param {boolean} clampToGround 是否贴地
   */
  _start(type, options) {
    const { style, clampToGround } = options ?? {};
    if (this._status !== "INIT") return;
    const self = this;
    this.drawer.start({
      type,
      onPointsChange: self._updateLabelFunc.bind(self),
      dynamicOptions: {
        ...style,
        clampToGround,
      },
      finalOptions: {
        ...style,
        clampToGround,
      },
      onEnd: this._onEnd,
    });
    this._status = "WORKING";
  }
  /**
   * 清除测量结果,重置绘制
   */
  end() {
    this.drawer.reset();
    this._labels.removeAll();
    this._status = "INIT";
  }
  destroy() {
    this.end();
    this.mouseTooltip.destroy();
    if (this._viewer && !this._viewer.isDestroyed()) {
      this._viewer.scene.primitives.remove(this._labels);
    }
    this._status = "DESTROY";
  }
};
var AreaMeasure = class extends Measure {
  _updateLabelFunc(positions) {
    this._labels.removeAll();
    if (positions.length < 3) return;
    const position = new Cartesian3_default(
      ...["x", "y", "z"].map((key) => mean(positions.map((item) => item[key]))),
    );
    this._labels.add({
      position,
      ...this._labelStyle,
      pixelOffset: new Cartesian2_default(-100, 0),
    });
    this._updateLabelTexts(positions);
  }
  /**
   * 计算多边形面积
   * @param {Cartesian3[]} positions 点位
   * @returns {number} 面积/平方米
   */
  getArea(positions) {
    const lonlats = this._cartesian2Lonlat(positions);
    const pg = polygon([[...lonlats, lonlats[0]]]);
    const polygonArea = area(pg);
    return polygonArea;
  }
  _updateLabelTexts(positions) {
    const label = this._labels.get(0);
    const area2 = +this.getArea(positions).toFixed(2);
    const unitedArea = +convertArea(area2, "meters", this._units).toFixed(2);
    label.text = `${this._locale.area}: ${this._locale.formatArea(
      area2,
      unitedArea,
      this._units,
    )}`;
  }
  _getDistance(pos1, pos2) {
    return Cartesian3_default.distance(pos1, pos2);
  }
  start(style = {}) {
    this.end();
    this._start("POLYGON", {
      style,
    });
  }
};
var AreaSurfaceMeasure = class extends AreaMeasure {
  /**
   * 贴地面积量算构造函数
   * @param viewer
   * @param [options.splitNum = 10] 插值数，将面分割的网格数, 默认为10
   */
  constructor(viewer, options = {}) {
    super(viewer, options);
    this._splitNum = options.splitNum ?? 10;
  }
  _calculateSurfaceArea(positions) {
    let result = 0;
    const bounds = getBounds(positions);
    const points = randomPoint(this._splitNum, {
      bbox: [bounds[0], bounds[1], bounds[2], bounds[3]],
    });
    const mainPoly = this._Cartesian2turfPolygon(positions);
    const voronoiPolygons = es_default2(points, {
      bbox: [bounds[0], bounds[1], bounds[2], bounds[3]],
    });
    voronoiPolygons.features.forEach((element) => {
      const intersectPoints = this._intersect(mainPoly, element.geometry);
      result += this.calculateDetailSurfaceArea(intersectPoints);
    });
    return result;
  }
  calculateDetailSurfaceArea(positions) {
    const worldPositions = [];
    positions.forEach((element) => {
      const pickResult = pickCartesian3(this._viewer, element);
      if (pickResult) worldPositions.push(pickResult);
    });
    const area2 = this._getWorldPositionsArea(worldPositions);
    return area2;
  }
  _getWorldPositionsArea(positions) {
    const x = [0];
    const y = [0];
    const geodesic = new EllipsoidGeodesic_default();
    const radiansPerDegree = Math.PI / 180;
    for (let i = 0; i < positions.length - 1; i += 1) {
      const p1 = positions[i];
      const p2 = positions[i + 1];
      const point1cartographic = Cartographic_default.fromCartesian(p1);
      const point2cartographic = Cartographic_default.fromCartesian(p2);
      geodesic.setEndPoints(point1cartographic, point2cartographic);
      const s = Math.sqrt(
        Math.pow(geodesic.surfaceDistance, 2) +
          Math.pow(point2cartographic.height - point1cartographic.height, 2),
      );
      const lat1 = point2cartographic.latitude * radiansPerDegree;
      const lon1 = point2cartographic.longitude * radiansPerDegree;
      const lat2 = point1cartographic.latitude * radiansPerDegree;
      const lon2 = point1cartographic.longitude * radiansPerDegree;
      let angle = -Math.atan2(
        Math.sin(lon1 - lon2) * Math.cos(lat2),
        Math.cos(lat1) * Math.sin(lat2) -
          Math.sin(lat1) * Math.cos(lat2) * Math.cos(lon1 - lon2),
      );
      if (angle < 0) {
        angle += Math.PI * 2;
      }
      y.push(Math.sin(angle) * s + y[i]);
      x.push(Math.cos(angle) * s + x[i]);
    }
    let sum = 0;
    for (let i = 0; i < x.length - 1; i += 1) {
      sum += x[i] * y[i + 1] - x[i + 1] * y[i];
    }
    return Math.abs(sum + x[x.length - 1] * y[0] - x[0] * y[y.length - 1]) / 2;
  }
  _Cartesian2turfPolygon(positions) {
    const coordinates = [[]];
    positions.forEach((element) => {
      coordinates[0].push([element.x, element.y]);
    });
    coordinates[0].push([positions[0].x, positions[0].y]);
    const pg = polygon(coordinates);
    return pg.geometry;
  }
  _intersect(poly1, poly2) {
    const intersection = intersect(poly1, poly2);
    if ((intersection == null ? void 0 : intersection.geometry) !== void 0) {
      return this._turfPloygon2CartesianArr(
        intersection == null ? void 0 : intersection.geometry,
      );
    } else {
      return [];
    }
  }
  _turfPloygon2CartesianArr(polygon2) {
    return polygon2.coordinates[0].map(
      (item) => new Cartesian2_default(item[0], item[1]),
    );
  }
  /**
   * 计算贴地的多边形面积
   * @param {Cartesian3[]} positions 点位
   * @returns {number} 面积/平方米
   */
  getArea(positions) {
    return this._calculateSurfaceArea(
      positions.map((item) =>
        SceneTransforms_default.wgs84ToWindowCoordinates(
          this._viewer.scene,
          item,
        ),
      ),
    );
  }
};
var DistanceMeasure = class extends Measure {
  _updateLabelFunc(positions) {
    this._labels.removeAll();
    positions.forEach((position) => {
      const newLabel = {
        position,
        ...this._labelStyle,
      };
      this._labels.add(newLabel);
    });
    this._updateLabelTexts(positions);
  }
  /**
   * 计算两点之间的距离
   * @param {Cartesian3} start 点位1
   * @param {Cartesian3} end 点位2
   * @returns {number} 距离/米
   */
  getDistance(start, end) {
    return Cartesian3_default.distance(start, end);
  }
  _updateLabelTexts(positions) {
    const num = positions.length;
    let distance = 0;
    for (let i = 0; i < num; i += 1) {
      const label = this._labels.get(i);
      if (i === 0) {
        label.text = this._locale.start;
        continue;
      } else {
        const newDis = +this.getDistance(
          positions[i - 1],
          positions[i],
        ).toFixed(2);
        const unitedNewDis = +convertLength(
          newDis,
          "meters",
          this._units,
        ).toFixed(2);
        distance += newDis;
        distance = +distance.toFixed(2);
        const unitedDistance = +convertLength(
          distance,
          "meters",
          this._units,
        ).toFixed(2);
        label.text =
          (i === num - 1 ? `${this._locale.total}: ` : "") +
          this._locale.formatLength(distance, unitedDistance, this._units) +
          (i > 1
            ? `
(+${this._locale.formatLength(newDis, unitedNewDis, this._units)})`
            : "");
      }
    }
  }
  start(style = {}) {
    this._start("POLYLINE", {
      style,
      clampToGround: false,
    });
  }
};
var DistanceSurfaceMeasure = class extends DistanceMeasure {
  constructor(viewer, options = {}) {
    super(viewer, options);
    this._splitNum = options.splitNum ?? 100;
  }
  /**
   * 计算线段的表面距离
   * @param startPoint  -线段起点的屏幕坐标
   * @param endPoint    -线段终点的屏幕坐标
   * @returns 表面距离
   */
  _calculateSurfaceDistance(startPoint, endPoint) {
    let resultDistance = 0;
    const sampleWindowPoints = [startPoint];
    const interval =
      Math.sqrt(
        Math.pow(endPoint.x - startPoint.x, 2) + (endPoint.y - startPoint.y, 2),
      ) / this._splitNum;
    for (let ii = 1; ii <= this._splitNum; ii += 1) {
      const tempPositon = this._findWindowPositionByPixelInterval(
        startPoint,
        endPoint,
        ii * interval,
      );
      sampleWindowPoints.push(tempPositon);
    }
    sampleWindowPoints.push(endPoint);
    for (let jj = 0; jj < sampleWindowPoints.length - 1; jj += 1) {
      resultDistance += this._calculateDetailSurfaceLength(
        sampleWindowPoints[jj + 1],
        sampleWindowPoints[jj],
      );
    }
    return resultDistance;
  }
  /**
   * 计算细分后的，每一小段的笛卡尔坐标距离（也就是大地坐标系距离）
   * @param startPoint -每一段线段起点
   * @param endPoint -每一段线段终点
   * @returns 表面距离
   */
  _calculateDetailSurfaceLength(startPoint, endPoint) {
    let innerS = 0;
    const surfaceStartCartesian3 = pickCartesian3(this._viewer, startPoint);
    const surfaceEndCartesian3 = pickCartesian3(this._viewer, endPoint);
    if (surfaceStartCartesian3 && surfaceEndCartesian3) {
      const cartographicStart = Cartographic_default.fromCartesian(
        surfaceStartCartesian3,
      );
      const cartographicEnd =
        Cartographic_default.fromCartesian(surfaceEndCartesian3);
      const geoD = new EllipsoidGeodesic_default();
      geoD.setEndPoints(cartographicStart, cartographicEnd);
      innerS = geoD.surfaceDistance;
      innerS = Math.sqrt(
        Math.pow(innerS, 2) +
          Math.pow(cartographicStart.height - cartographicEnd.height, 2),
      );
    }
    return innerS;
  }
  /**
   * 获取线段上距起点一定距离出的线上点坐标（屏幕坐标）
   * @param startPosition  -线段起点（屏幕坐标）
   * @param endPosition -线段终点（屏幕坐标）
   * @param interval -距起点距离
   * @returns -结果坐标（屏幕坐标）
   */
  _findWindowPositionByPixelInterval(startPosition, endPosition, interval) {
    const result = new Cartesian2_default(0, 0);
    const length = Math.sqrt(
      Math.pow(endPosition.x - startPosition.x, 2) +
        Math.pow(endPosition.y - startPosition.y, 2),
    );
    if (length < interval) {
      return result;
    } else {
      const x =
        (interval / length) * (endPosition.x - startPosition.x) +
        startPosition.x;
      const y =
        (interval / length) * (endPosition.y - startPosition.y) +
        startPosition.y;
      result.x = x;
      result.y = y;
    }
    return result;
  }
  getDistance(pos1, pos2) {
    const start = SceneTransforms_default.wgs84ToWindowCoordinates(
      this._viewer.scene,
      pos1,
    );
    const end = SceneTransforms_default.wgs84ToWindowCoordinates(
      this._viewer.scene,
      pos2,
    );
    return this._calculateSurfaceDistance(start, end);
  }
  start(style = {}) {
    this._start("POLYLINE", {
      clampToGround: true,
      style,
    });
  }
};

// node_modules/@cesium-extends/popup/dist/index.js
var Popup = class {
  constructor(viewer, options) {
    this._screenPosition = new Cartesian2_default();
    this._destroyed = false;
    this.setPosition = () => {
      if (!this._position) return;
      if (this._viewer && this._position) {
        if (this._viewer.scene.mode === SceneMode_default.SCENE3D) {
          const cameraPosition = this._viewer.scene.camera.position;
          const littleSphere = new BoundingSphere_default(
            new Cartesian3_default(0, 0, 0),
            635e4,
          );
          const occluder = new Occluder_default(littleSphere, cameraPosition);
          const visible = occluder.isPointVisible(this._position);
          if (!visible) {
            this.switchElementShow(false);
            return;
          }
        }
        const screenPosition = SceneTransforms_default.wgs84ToWindowCoordinates(
          this._viewer.scene,
          this._position,
        );
        const { _element: element2 } = this;
        if (element2 && screenPosition) {
          if (this._screenPosition) {
            if (
              this._screenPosition.x === screenPosition.x &&
              this._screenPosition.y === screenPosition.y
            ) {
              return;
            }
          }
          this.switchElementShow(true);
          const x =
            screenPosition.x - element2.clientWidth / 2 + this._offset[0];
          const y = screenPosition.y - element2.clientHeight + this._offset[1];
          element2.style.left = `${x}px`;
          element2.style.top = `${y}px`;
          this._screenPosition = screenPosition;
        }
      }
    };
    this._viewer = viewer;
    this._options = options;
    const { position, element, offset } = options;
    if (!element) {
      throw Error("no element!");
    }
    this._position = position
      ? Cartesian3_default.fromDegrees(position[0], position[1], position[2])
      : null;
    this._element = element;
    this._offset = [
      (offset == null ? void 0 : offset[0]) ?? 0,
      (offset == null ? void 0 : offset[1]) ?? 0,
    ];
    this.addMapListener();
  }
  set position(val) {
    if (!val) {
      this.switchElementShow(false);
      this._position = null;
      this._options.position = null;
      return;
    }
    this._position = Cartesian3_default.fromDegrees(val[0], val[1], val[2]);
    this._options.position = val;
    this.setPosition();
  }
  get position() {
    return this._options.position;
  }
  get destroyed() {
    return this._destroyed;
  }
  switchElementShow(val) {
    if (this._element) {
      this._element.style.display = val ? "block" : "none";
    }
  }
  /**
   * 地图添加监听，用于更新弹窗的位置
   */
  addMapListener() {
    var _a;
    (_a = this._viewer) == null
      ? void 0
      : _a.scene.postRender.addEventListener(this.setPosition);
  }
  destroy() {
    if (!this._viewer.isDestroyed()) {
      this._viewer.scene.postRender.removeEventListener(this.setPosition);
    }
    this.setPosition = void 0;
    this._destroyed = true;
  }
};

// node_modules/@cesium-extends/compass/dist/index.js
var compass_inner = `
<svg width="26" height="26" viewBox="0 0 26 26" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
<path fill-rule="evenodd" clip-rule="evenodd" d="M14.4404 24.9864C19.9559 24.3306 24.3306 19.9559 24.9864 14.4404C23.4698 15.4694 20.3773 16.2623 16.5723 16.5723C16.2623 20.3773 15.4694 23.4698 14.4404 24.9864ZM13 26C20.1797 26 26 20.1797 26 13C26 5.8203 20.1797 0 13 0C5.8203 0 0 5.8203 0 13C0 20.1797 5.8203 26 13 26ZM11.5596 1.01361C6.04407 1.6694 1.6694 6.04407 1.01361 11.5596C2.53022 10.5306 5.62274 9.73773 9.42771 9.4277C9.73773 5.62274 10.5306 2.53022 11.5596 1.01361ZM10.365 9.36206C10.539 7.31674 10.855 5.50274 11.2664 4.06271C11.5895 2.93219 11.9566 2.08481 12.3237 1.54138C12.7127 0.965546 12.9584 0.928571 13 0.928571C13.0416 0.928571 13.2873 0.965546 13.6763 1.54138C14.0434 2.08481 14.4105 2.93219 14.7336 4.06271C15.145 5.50274 15.461 7.31674 15.635 9.36206C14.7841 9.31201 13.9028 9.28571 13 9.28571C12.0972 9.28571 11.2159 9.31201 10.365 9.36206ZM9.36206 10.365C7.31674 10.539 5.50274 10.855 4.06271 11.2664C2.93219 11.5895 2.08481 11.9566 1.54138 12.3237C0.965545 12.7127 0.928572 12.9584 0.928571 13C0.928572 13.0416 0.965545 13.2873 1.54138 13.6763C2.08481 14.0434 2.93219 14.4105 4.06271 14.7336C5.50274 15.145 7.31674 15.461 9.36206 15.635C9.31201 14.7841 9.28571 13.9028 9.28571 13C9.28571 12.0972 9.31201 11.2159 9.36206 10.365ZM10.2964 15.7036C10.2428 14.8346 10.2143 13.9301 10.2143 13C10.2143 12.0699 10.2428 11.1654 10.2964 10.2964C11.1654 10.2428 12.0699 10.2143 13 10.2143C13.9301 10.2143 14.8346 10.2428 15.7036 10.2964C15.7572 11.1654 15.7857 12.0699 15.7857 13C15.7857 13.9301 15.7572 14.8346 15.7036 15.7036C14.8346 15.7572 13.9301 15.7857 13 15.7857C12.0699 15.7857 11.1654 15.7572 10.2964 15.7036ZM10.365 16.6379C10.539 18.6833 10.855 20.4973 11.2664 21.9373C11.5895 23.0678 11.9566 23.9152 12.3237 24.4586C12.7127 25.0345 12.9584 25.0714 13 25.0714C13.0416 25.0714 13.2873 25.0345 13.6763 24.4586C14.0434 23.9152 14.4105 23.0678 14.7336 21.9373C15.145 20.4973 15.461 18.6833 15.635 16.6379C14.7841 16.688 13.9028 16.7143 13 16.7143C12.0972 16.7143 11.2159 16.688 10.365 16.6379ZM9.42771 16.5723C9.73773 20.3773 10.5306 23.4698 11.5596 24.9864C6.04407 24.3306 1.6694 19.9559 1.01361 14.4404C2.53022 15.4694 5.62274 16.2623 9.42771 16.5723ZM16.6379 15.635C18.6833 15.461 20.4973 15.145 21.9373 14.7336C23.0678 14.4105 23.9152 14.0434 24.4586 13.6763C25.0345 13.2873 25.0714 13.0416 25.0714 13C25.0714 12.9584 25.0345 12.7127 24.4586 12.3237C23.9152 11.9566 23.0678 11.5895 21.9373 11.2664C20.4973 10.855 18.6833 10.539 16.6379 10.365C16.688 11.2159 16.7143 12.0972 16.7143 13C16.7143 13.9028 16.688 14.7841 16.6379 15.635ZM16.5723 9.4277C20.3773 9.73773 23.4698 10.5306 24.9864 11.5596C24.3306 6.04407 19.9559 1.6694 14.4404 1.01361C15.4694 2.53022 16.2623 5.62274 16.5723 9.4277Z" />
</svg>

`;
var compass_outer = `
<svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
<path fill-rule="evenodd" clip-rule="evenodd" d="M40 80C62.0914 80 80 62.0914 80 40C80 17.9086 62.0914 0 40 0C17.9086 0 0 17.9086 0 40C0 62.0914 17.9086 80 40 80ZM40 64C53.2548 64 64 53.2548 64 40C64 26.7452 53.2548 16 40 16C26.7452 16 16 26.7452 16 40C16 53.2548 26.7452 64 40 64Z" fill="#22293A"/>
<path d="M38 5V11H38.916V6.4874H38.9496L42.0504 11H42.9412V5H42.0252V9.46218H41.9916L38.9244 5H38Z" fill="#E2E5E8"/>
<rect opacity="0.8" x="3" y="40" width="8" height="1" fill="#5D5D62"/>
<rect opacity="0.8" x="68" y="40" width="8" height="1" fill="#5D5D62"/>
<rect opacity="0.8" x="40" y="76" width="8" height="1" transform="rotate(-90 40 76)" fill="#5D5D62"/>
<circle cx="65" cy="20" r="1" fill="#E2E5E8"/>
<circle cx="65" cy="60" r="1" fill="#E2E5E8"/>
<circle cx="15" cy="60" r="1" fill="#E2E5E8"/>
<circle cx="15" cy="20" r="1" fill="#E2E5E8"/>
</svg>

`;
var compass_rotation_marker = `
<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<svg width="53px" height="53px" viewBox="0 0 53 53" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" xmlns:sketch="http://www.bohemiancoding.com/sketch/ns">
    <g id="Page-1" stroke="none" stroke-width="1" fill="none" fill-rule="evenodd">
        <g id="compass-rotation-marker">
            <path d="M52.4399986,26.2199993 C52.4399986,11.7390936 40.7009051,0 26.2199993,0 C11.7390936,0 0,11.7390936 0,26.2199993 C0,40.7009051 11.7390936,52.4399986 26.2199993,52.4399986 C40.7009051,52.4399986 52.4399986,40.7009051 52.4399986,26.2199993 Z" id="rotator" stroke-opacity="0.135841259" stroke="#E2A549" stroke-width="9" opacity="0.201434235"></path>
            <path d="M0,26.2199993 C0,11.7390936 11.7390936,0 26.2199993,0 L26.2199993,9 C16.7096563,9 9,16.7096563 9,26.2199993" id="Shape" opacity="0.634561567" fill="#4990E2"></path>
        </g>
    </g>
</svg>
`;
var Icons = {
  compass_outer,
  compass_inner,
  compass_rotation_marker,
};
var e2 = [];
var t2 = [];
function n2(n4, r) {
  if (n4 && "undefined" != typeof document) {
    var a,
      s = true === r.prepend ? "prepend" : "append",
      d = true === r.singleTag,
      i =
        "string" == typeof r.container
          ? document.querySelector(r.container)
          : document.getElementsByTagName("head")[0];
    if (d) {
      var u = e2.indexOf(i);
      -1 === u && ((u = e2.push(i) - 1), (t2[u] = {})),
        (a = t2[u] && t2[u][s] ? t2[u][s] : (t2[u][s] = c()));
    } else a = c();
    65279 === n4.charCodeAt(0) && (n4 = n4.substring(1)),
      a.styleSheet
        ? (a.styleSheet.cssText += n4)
        : a.appendChild(document.createTextNode(n4));
  }
  function c() {
    var e4 = document.createElement("style");
    if ((e4.setAttribute("type", "text/css"), r.attributes))
      for (var t4 = Object.keys(r.attributes), n5 = 0; n5 < t4.length; n5++)
        e4.setAttribute(t4[n5], r.attributes[t4[n5]]);
    var a2 = "prepend" === s ? "afterbegin" : "beforeend";
    return i.insertAdjacentElement(a2, e4), e4;
  }
}
var css2 =
  ".cesium-compass{cursor:pointer;height:60px;pointer-events:auto;position:absolute;right:15px;top:100px;user-select:none;width:60px}.cesium-compass .out-ring{fill:rgba(23,49,71,.702);background-repeat:no-repeat;background-size:contain;border-radius:50%;height:60px;left:0;position:absolute;top:0;transition:all .3s ease;width:60px}.cesium-compass .out-ring svg{height:60px;width:60px}.cesium-compass:hover .rotation_marker svg{height:70.2px;width:70.2px}.cesium-compass .gyro{align-items:center;background:#fff;border-radius:50%;box-sizing:border-box;display:flex;height:30px;justify-content:center;margin:0 auto;padding:4px;position:relative;text-align:center;top:50%;transform:translateY(-50%);transition:all .3s ease;width:30px}.cesium-compass .gyro svg{height:20px;width:20px}.rotation_marker{background-repeat:no-repeat;background-size:contain;border-radius:50%;position:relative}.rotation_marker svg{height:60px;left:50%;position:absolute;top:50%;transform:translate(-50%,-50%);transition:all .3s ease;width:60px}.cesium-compass .gyro-active,.cesium-compass .gyro:hover{fill:#68adfe}";
n2(css2, {});
var Compass = class extends Widget {
  constructor(viewer, options = {}) {
    super(
      viewer,
      DomUtil.create(
        "div",
        "cesium-compass",
        options.container ?? viewer.container,
      ),
    );
    this._ifHover = false;
    this._options = options;
    this._wrapper.onmousedown = (e4) => {
      this._handleMouseDown(e4);
    };
    this._wrapper.ondblclick = () => {
      this._handleDoubleClick();
    };
    this._wrapper.onmouseover = () => {
      this._ifHover = true;
      this._postRenderHandler();
    };
    this._wrapper.onmouseleave = () => {
      this._ifHover = false;
      this._postRenderHandler();
    };
    this._compassRectangle = new DOMRect();
    this._orbitCursorAngle = 0;
    this._orbitCursorOpacity = 0;
    this._orbitLastTimestamp = 0;
    this._rotateInitialCameraAngle = 0;
    this._orbitFrame = void 0;
    this._orbitIsLook = false;
    this._rotateInitialCursorAngle = 0;
    this._rotateFrame = void 0;
    this._mouseMoveHandle = void 0;
    this._mouseUpHandle = void 0;
    this.enabled = true;
  }
  /**
   *
   * @private
   */
  _bindEvent() {
    this._viewer.scene.postRender.addEventListener(
      this._postRenderHandler,
      this,
    );
  }
  /**
   *
   * @private
   */
  _unbindEvent() {
    this._viewer.scene.postRender.removeEventListener(
      this._postRenderHandler,
      this,
    );
  }
  /**
   *
   * @private
   */
  _postRenderHandler() {
    const heading = this._viewer.camera.heading;
    if (this._outRing)
      this._outRing.style.cssText = `
      transform :  ${this._ifHover ? "scale(1.17)" : ""};
      -webkit-transform :  ${this._ifHover ? "scale(1.17)" : ""};
      `;
    const innerSvg = this._outRing.children.item(0);
    if (innerSvg)
      innerSvg.style.cssText = `
    transform : rotate(-${heading}rad);
    -webkit-transform : rotate(-${heading}rad);
    `;
  }
  _mountContent() {
    const { tips } = this._options;
    DomUtil.create("div", "out-ring-bg", this._wrapper);
    this._outRing = DomUtil.parseDom(Icons.compass_outer, "out-ring");
    this._wrapper.appendChild(this._outRing);
    this._gyro = DomUtil.parseDom(Icons.compass_inner, "gyro");
    this._wrapper.appendChild(this._gyro);
    this._outRing.title =
      (tips == null ? void 0 : tips.outer) ??
      "Drag outer ring: rotate view.\nDrag inner gyroscope: free orbit.\nDouble-click: reset view.\nTIP: You can also free orbit by holding the CTRL key and dragging the map.";
    this._gyro.title = (tips == null ? void 0 : tips.inner) ?? "";
    this._rotation_marker = DomUtil.parseDom(
      Icons.compass_rotation_marker,
      "rotation_marker",
    );
    this._wrapper.appendChild(this._rotation_marker);
    this._rotation_marker.style.visibility = "hidden";
    this._ready = true;
  }
  /**
   *
   * @param e
   * @returns {boolean}
   * @private
   */
  _handleMouseDown(e4) {
    var _a;
    const scene = this._viewer.scene;
    if (scene.mode === SceneMode_default.MORPHING) {
      return true;
    }
    const rect =
      (_a = e4.currentTarget) == null ? void 0 : _a.getBoundingClientRect();
    if (!rect) return false;
    this._compassRectangle = rect;
    const maxDistance = this._compassRectangle.width / 2;
    const vector = this._getVector(e4);
    const distanceFraction = Cartesian2_default.magnitude(vector) / maxDistance;
    if (distanceFraction < 50 / 145) {
      this._orbit(vector);
    } else if (distanceFraction < 1) {
      this._rotate(vector);
    } else {
      return true;
    }
    return true;
  }
  /**
   *
   * @param event
   * @returns {boolean}
   * @private
   */
  _handleDoubleClick() {
    const scene = this._viewer.scene;
    const camera = scene.camera;
    const sscc = scene.screenSpaceCameraController;
    if (scene.mode === SceneMode_default.MORPHING || !sscc.enableInputs) {
      return true;
    }
    if (
      scene.mode === SceneMode_default.COLUMBUS_VIEW &&
      !sscc.enableTranslate
    ) {
      return;
    }
    if (
      scene.mode === SceneMode_default.SCENE3D ||
      scene.mode === SceneMode_default.COLUMBUS_VIEW
    ) {
      if (!sscc.enableLook) {
        return;
      }
      if (scene.mode === SceneMode_default.SCENE3D) {
        if (!sscc.enableRotate) {
          return;
        }
      }
    }
    const center = this._getCameraFocus(true);
    if (!center) {
      return;
    }
    const cameraPosition = scene.globe.ellipsoid.cartographicToCartesian(
      camera.positionCartographic,
    );
    const surfaceNormal = scene.globe.ellipsoid.geodeticSurfaceNormal(center);
    const focusBoundingSphere = new BoundingSphere_default(center, 0);
    camera.flyToBoundingSphere(focusBoundingSphere, {
      offset: new HeadingPitchRange_default(
        0,
        Math_default.PI_OVER_TWO -
          Cartesian3_default.angleBetween(surfaceNormal, camera.directionWC),
        Cartesian3_default.distance(cameraPosition, center),
      ),
      duration: 1.5,
    });
    return true;
  }
  /**
   *
   * @param inWorldCoordinates
   * @returns {Cartesian3|undefined}
   * @private
   */
  _getCameraFocus(inWorldCoordinates) {
    var _a;
    let result = new Cartesian3_default();
    const scene = this._viewer.scene;
    const camera = scene.camera;
    if (scene.mode === SceneMode_default.MORPHING) {
      return void 0;
    }
    if ((_a = this._viewer.trackedEntity) == null ? void 0 : _a.position) {
      result = this._viewer.trackedEntity.position.getValue(
        this._viewer.clock.currentTime,
      );
    } else {
      const rayScratch = new Ray_default();
      rayScratch.origin = camera.positionWC;
      rayScratch.direction = camera.directionWC;
      result = scene.globe.pick(rayScratch, scene);
    }
    if (!result) {
      return void 0;
    }
    if (
      scene.mode === SceneMode_default.SCENE2D ||
      scene.mode === SceneMode_default.COLUMBUS_VIEW
    ) {
      result = camera.worldToCameraCoordinatesPoint(result);
      const unprojectedScratch = new Cartographic_default();
      if (inWorldCoordinates) {
        result = scene.globe.ellipsoid.cartographicToCartesian(
          scene.mapProjection.unproject(result, unprojectedScratch),
        );
      }
    } else {
      if (!inWorldCoordinates) {
        result = camera.worldToCameraCoordinatesPoint(result);
      }
    }
    return result;
  }
  /**
   *
   * @param vector
   * @private
   */
  _orbit(vector) {
    const scene = this._viewer.scene;
    const sscc = scene.screenSpaceCameraController;
    const camera = scene.camera;
    if (scene.mode === SceneMode_default.MORPHING || !sscc.enableInputs) {
      return;
    }
    switch (scene.mode) {
      case SceneMode_default.COLUMBUS_VIEW:
        if (sscc.enableLook) {
          break;
        }
        if (!sscc.enableTranslate || !sscc.enableTilt) {
          return;
        }
        break;
      case SceneMode_default.SCENE3D:
        if (sscc.enableLook) {
          break;
        }
        if (!sscc.enableTilt || !sscc.enableRotate) {
          return;
        }
        break;
      case SceneMode_default.SCENE2D:
        if (!sscc.enableTranslate) {
          return;
        }
        break;
    }
    this._mouseMoveHandle = (e4) => {
      this._orbitMouseMoveFunction(e4);
    };
    this._mouseUpHandle = () => {
      this._orbitMouseUpFunction();
    };
    document.removeEventListener("mousemove", this._mouseMoveHandle, false);
    document.removeEventListener("mouseup", this._mouseUpHandle, false);
    this._orbitLastTimestamp = getTimestamp_default();
    if (this._viewer.trackedEntity) {
      this._orbitFrame = void 0;
      this._orbitIsLook = false;
    } else {
      const center = this._getCameraFocus(true);
      if (!center) {
        this._orbitFrame = Transforms_default.eastNorthUpToFixedFrame(
          camera.positionWC,
          scene.globe.ellipsoid,
        );
        this._orbitIsLook = true;
      } else {
        this._orbitFrame = Transforms_default.eastNorthUpToFixedFrame(
          center,
          scene.globe.ellipsoid,
        );
        this._orbitIsLook = false;
      }
    }
    this._rotation_marker.style.visibility = "visible";
    this._gyro.className += " gyro-active";
    document.addEventListener("mousemove", this._mouseMoveHandle, false);
    document.addEventListener("mouseup", this._mouseUpHandle, false);
    this._viewer.clock.onTick.addEventListener(this._orbitTickFunction, this);
    this._updateAngleAndOpacity(vector, this._compassRectangle.width);
  }
  _orbitTickFunction() {
    const scene = this._viewer.scene;
    const camera = this._viewer.camera;
    const timestamp = getTimestamp_default();
    const deltaT = timestamp - this._orbitLastTimestamp;
    const rate = ((this._orbitCursorOpacity - 0.5) * 2.5) / 1e3;
    const distance = deltaT * rate;
    const angle = this._orbitCursorAngle + Math_default.PI_OVER_TWO;
    const x = Math.cos(angle) * distance;
    const y = Math.sin(angle) * distance;
    let oldTransform;
    if (this._orbitFrame) {
      oldTransform = Matrix4_default.clone(camera.transform);
      camera.lookAtTransform(this._orbitFrame);
    }
    if (scene.mode === SceneMode_default.SCENE2D) {
      camera.move(
        new Cartesian3_default(x, y, 0),
        (Math.max(scene.canvas.clientWidth, scene.canvas.clientHeight) / 100) *
          camera.positionCartographic.height *
          distance,
      );
    } else {
      if (this._orbitIsLook) {
        camera.look(Cartesian3_default.UNIT_Z, -x);
        camera.look(camera.right, -y);
      } else {
        camera.rotateLeft(x);
        camera.rotateUp(y);
      }
    }
    if (this._orbitFrame && oldTransform) {
      camera.lookAtTransform(oldTransform);
    }
    this._orbitLastTimestamp = timestamp;
  }
  /**
   *
   * @param vector
   * @param compassWidth
   * @private
   */
  _updateAngleAndOpacity(vector, compassWidth) {
    const angle = Math.atan2(-vector.y, vector.x);
    this._orbitCursorAngle = Math_default.zeroToTwoPi(
      angle - Math_default.PI_OVER_TWO,
    );
    const distance = Cartesian2_default.magnitude(vector);
    const maxDistance = compassWidth / 2;
    const distanceFraction = Math.min(distance / maxDistance, 1);
    this._orbitCursorOpacity = 0.5 * distanceFraction * distanceFraction + 0.5;
    this._rotation_marker.style.cssText = `
      transform: rotate(-${this._orbitCursorAngle}rad);
      opacity: ${this._orbitCursorOpacity}`;
  }
  /**
   *
   * @param e
   * @private
   */
  _orbitMouseMoveFunction(e4) {
    this._updateAngleAndOpacity(
      this._getVector(e4),
      this._compassRectangle.width,
    );
  }
  /**
   *
   * @private
   */
  _orbitMouseUpFunction() {
    if (!this._mouseMoveHandle || !this._mouseUpHandle) return;
    document.removeEventListener("mousemove", this._mouseMoveHandle, false);
    document.removeEventListener("mouseup", this._mouseUpHandle, false);
    this._viewer.clock.onTick.removeEventListener(
      this._orbitTickFunction,
      this,
    );
    this._mouseMoveHandle = void 0;
    this._mouseUpHandle = void 0;
    this._rotation_marker.style.visibility = "hidden";
    this._gyro.className = this._gyro.className.replace(" gyro-active", "");
  }
  /**
   *
   * @param vector
   * @private
   */
  _rotate(vector) {
    const scene = this._viewer.scene;
    const camera = scene.camera;
    const sscc = scene.screenSpaceCameraController;
    if (
      scene.mode === SceneMode_default.MORPHING ||
      scene.mode === SceneMode_default.SCENE2D ||
      !sscc.enableInputs
    ) {
      return;
    }
    if (
      !sscc.enableLook &&
      (scene.mode === SceneMode_default.COLUMBUS_VIEW ||
        (scene.mode === SceneMode_default.SCENE3D && !sscc.enableRotate))
    ) {
      return;
    }
    this._mouseMoveHandle = (e4) => {
      this._rotateMouseMoveFunction(e4);
    };
    this._mouseUpHandle = () => {
      this._rotateMouseUpFunction();
    };
    document.removeEventListener("mousemove", this._mouseMoveHandle, false);
    document.removeEventListener("mouseup", this._mouseUpHandle, false);
    this._rotateInitialCursorAngle = Math.atan2(-vector.y, vector.x);
    if (this._viewer.trackedEntity) {
      this._rotateFrame = void 0;
    } else {
      const center = this._getCameraFocus(true);
      if (
        !center ||
        (scene.mode === SceneMode_default.COLUMBUS_VIEW &&
          !sscc.enableLook &&
          !sscc.enableTranslate)
      ) {
        this._rotateFrame = Transforms_default.eastNorthUpToFixedFrame(
          camera.positionWC,
          scene.globe.ellipsoid,
        );
      } else {
        this._rotateFrame = Transforms_default.eastNorthUpToFixedFrame(
          center,
          scene.globe.ellipsoid,
        );
      }
    }
    let oldTransform;
    if (this._rotateFrame) {
      oldTransform = Matrix4_default.clone(camera.transform);
      camera.lookAtTransform(this._rotateFrame);
    }
    this._rotateInitialCameraAngle = -camera.heading;
    if (this._rotateFrame && oldTransform) {
      camera.lookAtTransform(oldTransform);
    }
    document.addEventListener("mousemove", this._mouseMoveHandle, false);
    document.addEventListener("mouseup", this._mouseUpHandle, false);
  }
  _rotateMouseMoveFunction(e4) {
    const camera = this._viewer.camera;
    const vector = this._getVector(e4);
    const angle = Math.atan2(-vector.y, vector.x);
    const angleDifference = angle - this._rotateInitialCursorAngle;
    const newCameraAngle = Math_default.zeroToTwoPi(
      this._rotateInitialCameraAngle - angleDifference,
    );
    let oldTransform;
    if (this._rotateFrame) {
      oldTransform = Matrix4_default.clone(camera.transform);
      camera.lookAtTransform(this._rotateFrame);
    }
    const currentCameraAngle = -camera.heading;
    camera.rotateRight(newCameraAngle - currentCameraAngle);
    if (this._rotateFrame && oldTransform) {
      camera.lookAtTransform(oldTransform);
    }
  }
  _rotateMouseUpFunction() {
    if (!this._mouseMoveHandle || !this._mouseUpHandle) return;
    document.removeEventListener("mousemove", this._mouseMoveHandle, false);
    document.removeEventListener("mouseup", this._mouseUpHandle, false);
    this._mouseMoveHandle = void 0;
    this._mouseUpHandle = void 0;
  }
  _getVector(e4) {
    const compassRectangle = this._compassRectangle;
    const center = new Cartesian2_default(
      (compassRectangle.right - compassRectangle.left) / 2,
      (compassRectangle.bottom - compassRectangle.top) / 2,
    );
    const clickLocation = new Cartesian2_default(
      e4.clientX - compassRectangle.left,
      e4.clientY - compassRectangle.top,
    );
    const vector = new Cartesian2_default();
    Cartesian2_default.subtract(clickLocation, center, vector);
    return vector;
  }
};

// node_modules/@cesium-extends/zoom-control/dist/index.js
var controller_decrease = `
<svg width="24" height="24" viewBox="0 0 48 48" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
  <rect width="48" height="48" fill-opacity="0.01"></rect>
  <path d="M10.5 24L38.5 24" stroke="#ffffff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"></path>
</svg>
`;
var controller_increase = `
<svg width="24" height="24" viewBox="0 0 48 48" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
  <rect width="48" height="48" fill-opacity="0.01"></rect>
  <path d="M24.0607 10L24.024 38" stroke="#ffffff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"></path>
  <path d="M10 24L38 24" stroke="#ffffff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"></path>
</svg>
`;
var controller_refresh = `
<svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
<path d="M9.02352 2.44583L14.5642 6.42334V16.0284H11.7852V10.4703H6.22711V16.0284H3.44807V6.42334L9.02352 2.44583ZM9.02352 0.899994C8.88457 0.899994 8.74562 0.934732 8.62403 1.02158L0.147959 7.06599C-0.129945 7.25705 0.00900736 7.69127 0.356387 7.69127H2.05855V17.0705C2.05855 17.2616 2.21487 17.4179 2.40593 17.4179H7.26925C7.46031 17.4179 7.61663 17.2616 7.61663 17.0705V11.8598H10.3957V17.0705C10.3957 17.2616 10.552 17.4179 10.7431 17.4179H15.6064C15.7974 17.4179 15.9538 17.2616 15.9538 17.0705V7.69127H17.6559C17.9859 7.69127 18.1249 7.25705 17.8643 7.06599L9.42301 1.03895C9.30142 0.952101 9.16247 0.899994 9.02352 0.899994Z" />
</svg>
`;
var Icons2 = {
  controller_decrease,
  controller_increase,
  controller_refresh,
};
var e3 = [];
var t3 = [];
function n3(n4, r) {
  if (n4 && "undefined" != typeof document) {
    var a,
      s = true === r.prepend ? "prepend" : "append",
      d = true === r.singleTag,
      i =
        "string" == typeof r.container
          ? document.querySelector(r.container)
          : document.getElementsByTagName("head")[0];
    if (d) {
      var u = e3.indexOf(i);
      -1 === u && ((u = e3.push(i) - 1), (t3[u] = {})),
        (a = t3[u] && t3[u][s] ? t3[u][s] : (t3[u][s] = c()));
    } else a = c();
    65279 === n4.charCodeAt(0) && (n4 = n4.substring(1)),
      a.styleSheet
        ? (a.styleSheet.cssText += n4)
        : a.appendChild(document.createTextNode(n4));
  }
  function c() {
    var e4 = document.createElement("style");
    if ((e4.setAttribute("type", "text/css"), r.attributes))
      for (var t4 = Object.keys(r.attributes), n5 = 0; n5 < t4.length; n5++)
        e4.setAttribute(t4[n5], r.attributes[t4[n5]]);
    var a2 = "prepend" === s ? "afterbegin" : "beforeend";
    return i.insertAdjacentElement(a2, e4), e4;
  }
}
var css3 =
  ".cesium-zoom-controller{border-radius:100px;box-sizing:border-box;display:flex;flex-direction:column;line-height:1.2rem;pointer-events:auto;position:absolute;right:30px;text-align:center;top:187px;user-select:none}.cesium-zoom-controller .refresh,.cesium-zoom-controller .zoom-in,.cesium-zoom-controller .zoom-out{border-radius:14%;margin-bottom:5px}.cesium-zoom-controller .cesium-button{background:#2a2e39;border:none;margin-right:0;transition:all .3s cubic-bezier(.645,.045,.355,1);transition-delay:0s;transition-duration:.2s;transition-property:all;transition-timing-function:cubic-bezier(.645,.045,.355,1)}.cesium-zoom-controller .cesium-button:hover{background:#48b;box-shadow:none}.cesium-zoom-controller .cesium-button:active{fill:#edffff;background:#adf;color:#edffff}.cesium-zoom-controller .cesium-toolbar-button{align-items:center;display:flex;height:30px;justify-content:center;width:30px}";
n3(css3, {});
var ZoomController = class extends Widget {
  constructor(viewer, options = {}) {
    super(
      viewer,
      DomUtil.create(
        "div",
        "cesium-zoom-controller",
        options.container ?? viewer.container,
      ),
    );
    this._options = options;
    this.enabled = true;
  }
  /**
   *
   * @param scene
   * @returns {Cartesian3}
   * @private
   */
  _getCameraFocus(scene) {
    const ray = new Ray_default(
      scene.camera.positionWC,
      scene.camera.directionWC,
    );
    const intersections = IntersectionTests_default.rayEllipsoid(
      ray,
      Ellipsoid_default.WGS84,
    );
    if (intersections) {
      return Ray_default.getPoint(ray, intersections.start);
    }
    return IntersectionTests_default.grazingAltitudeLocation(
      ray,
      Ellipsoid_default.WGS84,
    );
  }
  /**
   *
   * @param camera
   * @param focus
   * @param scalar
   * @returns {Cartesian3}
   * @private
   */
  _getCameraPosition(camera, focus, scalar) {
    const cartesian3Scratch = new Cartesian3_default();
    const direction = Cartesian3_default.subtract(
      focus,
      camera.position,
      cartesian3Scratch,
    );
    const movementVector = Cartesian3_default.multiplyByScalar(
      direction,
      scalar,
      cartesian3Scratch,
    );
    return Cartesian3_default.add(
      camera.position,
      movementVector,
      cartesian3Scratch,
    );
  }
  /**
   *
   * @returns {boolean}
   * @private
   */
  _zoomIn() {
    const scene = this._viewer.scene;
    const camera = scene.camera;
    if (scene.mode === SceneMode_default.SCENE3D) {
      const focus = this._getCameraFocus(scene);
      const cameraPosition = this._getCameraPosition(camera, focus, 1 / 2);
      camera.flyTo({
        destination: cameraPosition,
        orientation: {
          heading: camera.heading,
          pitch: camera.pitch,
          roll: camera.roll,
        },
        duration: 0.5,
        convert: false,
      });
    } else {
      camera.zoomIn(camera.positionCartographic.height * 0.5);
    }
  }
  /**
   *
   * @private
   */
  _refresh() {
    if (this._options.home) {
      this._viewer.camera.flyTo({
        destination: this._options.home,
        orientation: {
          heading: Math_default.toRadians(0),
          pitch: Math_default.toRadians(-90),
          roll: Math_default.toRadians(0),
        },
        duration: 1,
      });
    } else {
      this._viewer.camera.flyHome(1);
    }
  }
  /**
   *
   * @returns {boolean}
   * @private
   */
  _zoomOut() {
    const scene = this._viewer.scene;
    const camera = scene.camera;
    if (scene.mode === SceneMode_default.SCENE3D) {
      const focus = this._getCameraFocus(scene);
      const cameraPosition = this._getCameraPosition(camera, focus, -1);
      camera.flyTo({
        destination: cameraPosition,
        orientation: {
          heading: camera.heading,
          pitch: camera.pitch,
          roll: camera.roll,
        },
        duration: 0.5,
        convert: false,
      });
    } else {
      camera.zoomOut(camera.positionCartographic.height);
    }
  }
  /**
   *
   * @private
   */
  _mountContent() {
    const { tips } = this._options;
    this._zoomInEl = DomUtil.parseDom(
      Icons2.controller_increase,
      "zoom-in cesium-toolbar-button cesium-button",
    );
    this._refreshEl = DomUtil.parseDom(
      Icons2.controller_refresh,
      "refresh cesium-toolbar-button cesium-button",
    );
    this._zoomOutEl = DomUtil.parseDom(
      Icons2.controller_decrease,
      "zoom-out cesium-toolbar-button cesium-button",
    );
    this._wrapper.appendChild(this._refreshEl);
    this._wrapper.appendChild(this._zoomInEl);
    this._wrapper.appendChild(this._zoomOutEl);
    this._zoomInEl.title = (tips == null ? void 0 : tips.zoomIn) ?? "Zoom in";
    this._zoomOutEl.title =
      (tips == null ? void 0 : tips.zoomOut) ?? "Zoom out";
    this._refreshEl.title =
      (tips == null ? void 0 : tips.refresh) ?? "Reset zoom";
    this._zoomInEl.onclick = () => {
      this._zoomIn();
    };
    this._refreshEl.onclick = () => {
      this._refresh();
    };
    this._zoomOutEl.onclick = () => {
      this._zoomOut();
    };
    this._ready = true;
  }
};

// node_modules/@cesium-extends/sync-viewer/dist/index.js
var SyncViewer = class {
  constructor(leftViewer, rightViewer, options = {}) {
    this._currentOperation = "left";
    this._destroyed = false;
    this.leftChangeEvent = () => {
      if (this._currentOperation === "left" && this.synchronous) {
        const viewPoint = this.getViewPoint(this._leftViewer);
        if (
          this._leftViewer.scene.mode !== SceneMode_default.SCENE3D &&
          viewPoint.worldPosition
        ) {
          this._rightViewer.scene.camera.lookAt(
            viewPoint.worldPosition,
            new Cartesian3_default(0, 0, viewPoint.height),
          );
        } else {
          this._rightViewer.scene.camera.setView({
            destination: viewPoint.destination,
            orientation: viewPoint.orientation,
          });
        }
      }
    };
    this.rightChangeEvent = () => {
      if (this._currentOperation === "right" && this.synchronous) {
        const viewPoint = this.getViewPoint(this._rightViewer);
        if (
          this._rightViewer.scene.mode !== SceneMode_default.SCENE3D &&
          viewPoint.worldPosition
        ) {
          this._leftViewer.scene.camera.lookAt(
            viewPoint.worldPosition,
            new Cartesian3_default(0, 0, viewPoint.height),
          );
        } else {
          this._leftViewer.scene.camera.setView({
            destination: viewPoint.destination,
            orientation: viewPoint.orientation,
          });
        }
      }
    };
    this.leftViewerMouseMove = () => {
      this._currentOperation = "left";
      if (this._rightViewer.scene.mode !== SceneMode_default.MORPHING)
        this._rightViewer.scene.camera.lookAtTransform(
          Matrix4_default.IDENTITY,
        );
    };
    this.rightViewerMouseMove = () => {
      this._currentOperation = "right";
      if (this._leftViewer.scene.mode !== SceneMode_default.MORPHING)
        this._leftViewer.scene.camera.lookAtTransform(Matrix4_default.IDENTITY);
    };
    if (!leftViewer || !rightViewer) throw Error("viewer can't be empty!");
    this._leftViewer = leftViewer;
    this._rightViewer = rightViewer;
    this._options = options;
    this._leftHandler = new ScreenSpaceEventHandler_default(
      leftViewer.scene.canvas,
    );
    this._rightHandler = new ScreenSpaceEventHandler_default(
      rightViewer.scene.canvas,
    );
    this.synchronous = true;
    const leftCamera = this._leftViewer.camera;
    const rightCamera = this._rightViewer.camera;
    this._originRate = {
      left: leftCamera.percentageChanged,
      right: rightCamera.percentageChanged,
    };
    leftCamera.percentageChanged = this._options.percentageChanged ?? 0.01;
    rightCamera.percentageChanged = this._options.percentageChanged ?? 0.01;
    this.start();
  }
  get isDestory() {
    return this._destroyed;
  }
  getViewPoint(viewer) {
    const camera = viewer.camera;
    const viewCenter = new Cartesian2_default(
      Math.floor(viewer.canvas.clientWidth / 2),
      Math.floor(viewer.canvas.clientHeight / 2),
    );
    const worldPosition = viewer.scene.camera.pickEllipsoid(viewCenter);
    return {
      worldPosition,
      height: camera.positionCartographic.height,
      destination: camera.position.clone(),
      orientation: {
        heading: camera.heading,
        pitch: camera.pitch,
        roll: camera.roll,
      },
    };
  }
  start() {
    this.synchronous = true;
    this._leftHandler.setInputAction(
      this.leftViewerMouseMove,
      ScreenSpaceEventType_default.MOUSE_MOVE,
    );
    this._rightHandler.setInputAction(
      this.rightViewerMouseMove,
      ScreenSpaceEventType_default.MOUSE_MOVE,
    );
    this._leftViewer.camera.changed.addEventListener(this.leftChangeEvent);
    this._rightViewer.camera.changed.addEventListener(this.rightChangeEvent);
  }
  destroy() {
    this.synchronous = false;
    if (!this._leftViewer.isDestroyed()) {
      this._leftViewer.camera.percentageChanged = this._originRate.left;
      this._leftViewer.camera.changed.removeEventListener(this.leftChangeEvent);
      this._leftHandler.destroy();
    }
    if (!this._rightViewer.isDestroyed()) {
      this._rightViewer.camera.percentageChanged = this._originRate.right;
      this._rightViewer.camera.changed.removeEventListener(
        this.rightChangeEvent,
      );
      this._rightHandler.destroy();
    }
    this._destroyed = true;
  }
};

// node_modules/@cesium-extends/heat/dist/index.js
var h337 = __toESM(require_heatmap());
var HeatMapLayer = class {
  constructor(options) {
    this._destroyed = false;
    this._viewer = options.viewer;
    this._autoRadiusConfig = {
      enabled: false,
      min: 1e6,
      max: 1e7,
      maxRadius: 10,
      minRadius: 1,
      ...options.autoRadiusConfig,
    };
    this._container = newDiv(
      {
        position: `absolute`,
        top: 0,
        left: 0,
        "z-index": -100,
        overflow: "hidden",
        width: 0,
        height: 0,
      },
      document.body,
    );
    this._tolerance = options.tolerance ?? 0;
    this._data = options.data;
    this._getDataRange(this._data);
    const { east, west, north, sourth } = this._dataRange;
    const canvasConfig = {
      minSize: 1024,
      maxSize: 1e4,
      autoResize: true,
      width: 1024,
      height: 1024,
      ...options.canvasConfig,
    };
    const height = north - sourth,
      width = east - west;
    const radius = height / width;
    if (canvasConfig == null ? void 0 : canvasConfig.autoResize) {
      const length = this._data.length;
      const w =
        length > canvasConfig.maxSize
          ? canvasConfig.maxSize
          : length < canvasConfig.minSize
            ? canvasConfig.minSize
            : length;
      const h = w * radius;
      this._canvasConfig = {
        ...canvasConfig,
        width: w,
        height: h,
      };
    } else {
      if (!canvasConfig.width || !canvasConfig.height) {
        throw Error("specify width and height if not auto resize");
      }
      this._canvasConfig = canvasConfig;
    }
    const config = {
      ...options.heatStyle,
      container: newDiv(
        {
          width: this._canvasConfig.width,
          height: this._canvasConfig.height,
        },
        this._container,
      ),
    };
    this.heatMap = h337.create(config);
    this.updateCesium();
    this.cameraMoveEnd = () => this.updateCesium();
    if (this._autoRadiusConfig.enabled)
      this.viewer.camera.moveEnd.addEventListener(this.cameraMoveEnd);
  }
  get viewer() {
    return this._viewer;
  }
  get layer() {
    return this._layer;
  }
  set show(val) {
    if (this._layer) this._layer.show = val;
  }
  get show() {
    var _a;
    return ((_a = this._layer) == null ? void 0 : _a.show) ?? false;
  }
  get destroyed() {
    return this._destroyed;
  }
  set data(val) {
    this._data = val;
    this._getDataRange(this._data);
    this.updateCesium();
  }
  get data() {
    return this._data;
  }
  get autoRadiusConfig() {
    return this._autoRadiusConfig;
  }
  set autoRadiusConfig(val) {
    this._autoRadiusConfig = {
      ...this._autoRadiusConfig,
      ...val,
    };
    this._viewer.camera.moveEnd.removeEventListener(this.cameraMoveEnd);
    if (this._autoRadiusConfig.enabled)
      this.viewer.camera.moveEnd.addEventListener(this.cameraMoveEnd);
  }
  get dataRange() {
    return this._dataRange;
  }
  changeConfig(config) {
    if (!config) return;
    this.heatMap.configure(config);
    this.updateCesium();
  }
  /**
   * 按当前的相机高度调整点的辐射（越高，越大）
   */
  _updateHeatmap() {
    let data = this.convertHeatItem(this.data);
    if (this._autoRadiusConfig.enabled) {
      const h = this.viewer.camera.getMagnitude();
      const { min, max, minRadius, maxRadius } = this._autoRadiusConfig;
      const newRadius =
        minRadius + ((maxRadius - minRadius) * (h - min)) / (max - min);
      data = data.map(({ x, y, value }) => {
        return {
          x,
          y,
          value,
          radius: newRadius,
        };
      });
    }
    this.heatMap.setData({
      min: this._dataRange.min,
      max: this._dataRange.max,
      data,
    });
  }
  /**
   * 更新cesium显示
   */
  updateCesium() {
    if (this._destroyed) return;
    if (this._layer) {
      this.viewer.scene.imageryLayers.remove(this._layer);
    }
    this._updateHeatmap();
    const { west, sourth, east, north } = this._dataRange;
    const provider = new SingleTileImageryProvider_default({
      url: this.heatMap.getDataURL(),
      rectangle: Rectangle_default.fromDegrees(west, sourth, east, north),
      tileHeight: this._canvasConfig.height,
      tileWidth: this._canvasConfig.width,
    });
    this._layer = this.viewer.scene.imageryLayers.addImageryProvider(provider);
  }
  convertHeatItem(heatItems) {
    const data = heatItems.map((item) => {
      const xy = this.convertPos(item.pos);
      return {
        x: +xy[0],
        y: +xy[1],
        value: item.value,
      };
    });
    return data;
  }
  convertPos(pos) {
    const [lon, lat] = pos;
    const { west, east, sourth, north } = this._dataRange;
    const x = ((lon - west) / (east - west)) * this._canvasConfig.width;
    const y = ((north - lat) / (north - sourth)) * this._canvasConfig.height;
    return [+x, +y];
  }
  _getDataRange(data) {
    const result = {
      west: Math.min(...data.map((item) => item.pos[0])),
      east: Math.max(...data.map((item) => item.pos[0])),
      sourth: Math.min(...data.map((item) => item.pos[1])),
      north: Math.max(...data.map((item) => item.pos[1])),
      min: Math.min(...data.map((item) => item.value)),
      max: Math.max(...data.map((item) => item.value)),
    };
    const { west, sourth, east, north } = result;
    const tolerance = this._tolerance;
    this._dataRange = {
      ...result,
      west: Math.max(west - tolerance, -180),
      east: Math.min(east + tolerance, 180),
      sourth: Math.max(sourth - 1, -90),
      north: Math.min(180, north + tolerance),
    };
    return result;
  }
  remove() {
    let bool = false;
    this._viewer.camera.moveEnd.removeEventListener(this.cameraMoveEnd);
    if (this.layer && this._viewer) {
      bool = this._viewer.scene.imageryLayers.remove(this.layer);
      this.viewer.scene.requestRender();
    } else {
      bool = true;
    }
    return bool;
  }
  destroy() {
    if (this._container) this._container.remove();
    this._destroyed = this.remove();
    return this._destroyed;
  }
};
function newDiv(style, parent) {
  const div = document.createElement("div");
  if (parent) parent.append(div);
  for (const k in style) {
    if (typeof style[k] === "number") {
      div.style[k] = style[k] + "px";
      continue;
    }
    div.style[k] = style[k];
  }
  return div;
}
export {
  AreaMeasure,
  AreaSurfaceMeasure,
  Compass,
  DistanceMeasure,
  DistanceSurfaceMeasure,
  Drawer,
  GeoJsonPrimitiveLayer,
  HeatMapLayer,
  Measure,
  MouseTooltip,
  Popup,
  Subscriber,
  SyncViewer,
  Tooltip,
  ZoomController as ZoomControl,
  dataSourceRender,
  defaultOptions,
  getPositionsCenter,
  primitiveGeoJsonRender,
  renderGeoJson,
  renderPrimitiveGeoJson,
  updateDataSourcePosition,
};
//# sourceMappingURL=cesium-extends.js.map

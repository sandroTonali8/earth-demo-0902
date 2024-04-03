import { __export } from "./chunk-2LSFTFF7.js";

// node_modules/@turf/helpers/dist/es/index.js
var es_exports = {};
__export(es_exports, {
  areaFactors: () => areaFactors,
  bearingToAzimuth: () => bearingToAzimuth,
  convertArea: () => convertArea,
  convertLength: () => convertLength,
  degreesToRadians: () => degreesToRadians,
  earthRadius: () => earthRadius,
  factors: () => factors,
  feature: () => feature,
  featureCollection: () => featureCollection,
  geometry: () => geometry,
  geometryCollection: () => geometryCollection,
  isNumber: () => isNumber,
  isObject: () => isObject,
  lengthToDegrees: () => lengthToDegrees,
  lengthToRadians: () => lengthToRadians,
  lineString: () => lineString,
  lineStrings: () => lineStrings,
  multiLineString: () => multiLineString,
  multiPoint: () => multiPoint,
  multiPolygon: () => multiPolygon,
  point: () => point,
  points: () => points,
  polygon: () => polygon,
  polygons: () => polygons,
  radiansToDegrees: () => radiansToDegrees,
  radiansToLength: () => radiansToLength,
  round: () => round,
  unitsFactors: () => unitsFactors,
  validateBBox: () => validateBBox,
  validateId: () => validateId,
});
var earthRadius = 63710088e-1;
var factors = {
  centimeters: earthRadius * 100,
  centimetres: earthRadius * 100,
  degrees: earthRadius / 111325,
  feet: earthRadius * 3.28084,
  inches: earthRadius * 39.37,
  kilometers: earthRadius / 1e3,
  kilometres: earthRadius / 1e3,
  meters: earthRadius,
  metres: earthRadius,
  miles: earthRadius / 1609.344,
  millimeters: earthRadius * 1e3,
  millimetres: earthRadius * 1e3,
  nauticalmiles: earthRadius / 1852,
  radians: 1,
  yards: earthRadius * 1.0936,
};
var unitsFactors = {
  centimeters: 100,
  centimetres: 100,
  degrees: 1 / 111325,
  feet: 3.28084,
  inches: 39.37,
  kilometers: 1 / 1e3,
  kilometres: 1 / 1e3,
  meters: 1,
  metres: 1,
  miles: 1 / 1609.344,
  millimeters: 1e3,
  millimetres: 1e3,
  nauticalmiles: 1 / 1852,
  radians: 1 / earthRadius,
  yards: 1.0936133,
};
var areaFactors = {
  acres: 247105e-9,
  centimeters: 1e4,
  centimetres: 1e4,
  feet: 10.763910417,
  hectares: 1e-4,
  inches: 1550.003100006,
  kilometers: 1e-6,
  kilometres: 1e-6,
  meters: 1,
  metres: 1,
  miles: 386e-9,
  millimeters: 1e6,
  millimetres: 1e6,
  yards: 1.195990046,
};
function feature(geom, properties, options) {
  if (options === void 0) {
    options = {};
  }
  var feat = { type: "Feature" };
  if (options.id === 0 || options.id) {
    feat.id = options.id;
  }
  if (options.bbox) {
    feat.bbox = options.bbox;
  }
  feat.properties = properties || {};
  feat.geometry = geom;
  return feat;
}
function geometry(type, coordinates, _options) {
  if (_options === void 0) {
    _options = {};
  }
  switch (type) {
    case "Point":
      return point(coordinates).geometry;
    case "LineString":
      return lineString(coordinates).geometry;
    case "Polygon":
      return polygon(coordinates).geometry;
    case "MultiPoint":
      return multiPoint(coordinates).geometry;
    case "MultiLineString":
      return multiLineString(coordinates).geometry;
    case "MultiPolygon":
      return multiPolygon(coordinates).geometry;
    default:
      throw new Error(type + " is invalid");
  }
}
function point(coordinates, properties, options) {
  if (options === void 0) {
    options = {};
  }
  if (!coordinates) {
    throw new Error("coordinates is required");
  }
  if (!Array.isArray(coordinates)) {
    throw new Error("coordinates must be an Array");
  }
  if (coordinates.length < 2) {
    throw new Error("coordinates must be at least 2 numbers long");
  }
  if (!isNumber(coordinates[0]) || !isNumber(coordinates[1])) {
    throw new Error("coordinates must contain numbers");
  }
  var geom = {
    type: "Point",
    coordinates,
  };
  return feature(geom, properties, options);
}
function points(coordinates, properties, options) {
  if (options === void 0) {
    options = {};
  }
  return featureCollection(
    coordinates.map(function (coords) {
      return point(coords, properties);
    }),
    options,
  );
}
function polygon(coordinates, properties, options) {
  if (options === void 0) {
    options = {};
  }
  for (
    var _i = 0, coordinates_1 = coordinates;
    _i < coordinates_1.length;
    _i++
  ) {
    var ring = coordinates_1[_i];
    if (ring.length < 4) {
      throw new Error(
        "Each LinearRing of a Polygon must have 4 or more Positions.",
      );
    }
    for (var j = 0; j < ring[ring.length - 1].length; j++) {
      if (ring[ring.length - 1][j] !== ring[0][j]) {
        throw new Error("First and last Position are not equivalent.");
      }
    }
  }
  var geom = {
    type: "Polygon",
    coordinates,
  };
  return feature(geom, properties, options);
}
function polygons(coordinates, properties, options) {
  if (options === void 0) {
    options = {};
  }
  return featureCollection(
    coordinates.map(function (coords) {
      return polygon(coords, properties);
    }),
    options,
  );
}
function lineString(coordinates, properties, options) {
  if (options === void 0) {
    options = {};
  }
  if (coordinates.length < 2) {
    throw new Error("coordinates must be an array of two or more positions");
  }
  var geom = {
    type: "LineString",
    coordinates,
  };
  return feature(geom, properties, options);
}
function lineStrings(coordinates, properties, options) {
  if (options === void 0) {
    options = {};
  }
  return featureCollection(
    coordinates.map(function (coords) {
      return lineString(coords, properties);
    }),
    options,
  );
}
function featureCollection(features, options) {
  if (options === void 0) {
    options = {};
  }
  var fc = { type: "FeatureCollection" };
  if (options.id) {
    fc.id = options.id;
  }
  if (options.bbox) {
    fc.bbox = options.bbox;
  }
  fc.features = features;
  return fc;
}
function multiLineString(coordinates, properties, options) {
  if (options === void 0) {
    options = {};
  }
  var geom = {
    type: "MultiLineString",
    coordinates,
  };
  return feature(geom, properties, options);
}
function multiPoint(coordinates, properties, options) {
  if (options === void 0) {
    options = {};
  }
  var geom = {
    type: "MultiPoint",
    coordinates,
  };
  return feature(geom, properties, options);
}
function multiPolygon(coordinates, properties, options) {
  if (options === void 0) {
    options = {};
  }
  var geom = {
    type: "MultiPolygon",
    coordinates,
  };
  return feature(geom, properties, options);
}
function geometryCollection(geometries, properties, options) {
  if (options === void 0) {
    options = {};
  }
  var geom = {
    type: "GeometryCollection",
    geometries,
  };
  return feature(geom, properties, options);
}
function round(num, precision) {
  if (precision === void 0) {
    precision = 0;
  }
  if (precision && !(precision >= 0)) {
    throw new Error("precision must be a positive number");
  }
  var multiplier = Math.pow(10, precision || 0);
  return Math.round(num * multiplier) / multiplier;
}
function radiansToLength(radians, units) {
  if (units === void 0) {
    units = "kilometers";
  }
  var factor = factors[units];
  if (!factor) {
    throw new Error(units + " units is invalid");
  }
  return radians * factor;
}
function lengthToRadians(distance, units) {
  if (units === void 0) {
    units = "kilometers";
  }
  var factor = factors[units];
  if (!factor) {
    throw new Error(units + " units is invalid");
  }
  return distance / factor;
}
function lengthToDegrees(distance, units) {
  return radiansToDegrees(lengthToRadians(distance, units));
}
function bearingToAzimuth(bearing) {
  var angle = bearing % 360;
  if (angle < 0) {
    angle += 360;
  }
  return angle;
}
function radiansToDegrees(radians) {
  var degrees = radians % (2 * Math.PI);
  return (degrees * 180) / Math.PI;
}
function degreesToRadians(degrees) {
  var radians = degrees % 360;
  return (radians * Math.PI) / 180;
}
function convertLength(length3, originalUnit, finalUnit) {
  if (originalUnit === void 0) {
    originalUnit = "kilometers";
  }
  if (finalUnit === void 0) {
    finalUnit = "kilometers";
  }
  if (!(length3 >= 0)) {
    throw new Error("length must be a positive number");
  }
  return radiansToLength(lengthToRadians(length3, originalUnit), finalUnit);
}
function convertArea(area2, originalUnit, finalUnit) {
  if (originalUnit === void 0) {
    originalUnit = "meters";
  }
  if (finalUnit === void 0) {
    finalUnit = "kilometers";
  }
  if (!(area2 >= 0)) {
    throw new Error("area must be a positive number");
  }
  var startFactor = areaFactors[originalUnit];
  if (!startFactor) {
    throw new Error("invalid original units");
  }
  var finalFactor = areaFactors[finalUnit];
  if (!finalFactor) {
    throw new Error("invalid final units");
  }
  return (area2 / startFactor) * finalFactor;
}
function isNumber(num) {
  return !isNaN(num) && num !== null && !Array.isArray(num);
}
function isObject(input) {
  return !!input && input.constructor === Object;
}
function validateBBox(bbox) {
  if (!bbox) {
    throw new Error("bbox is required");
  }
  if (!Array.isArray(bbox)) {
    throw new Error("bbox must be an Array");
  }
  if (bbox.length !== 4 && bbox.length !== 6) {
    throw new Error("bbox must be an Array of 4 or 6 numbers");
  }
  bbox.forEach(function (num) {
    if (!isNumber(num)) {
      throw new Error("bbox must only contain numbers");
    }
  });
}
function validateId(id) {
  if (!id) {
    throw new Error("id is required");
  }
  if (["string", "number"].indexOf(typeof id) === -1) {
    throw new Error("id must be a number or a string");
  }
}

// node_modules/@turf/meta/dist/es/index.js
var es_exports2 = {};
__export(es_exports2, {
  coordAll: () => coordAll,
  coordEach: () => coordEach,
  coordReduce: () => coordReduce,
  featureEach: () => featureEach,
  featureReduce: () => featureReduce,
  findPoint: () => findPoint,
  findSegment: () => findSegment,
  flattenEach: () => flattenEach,
  flattenReduce: () => flattenReduce,
  geomEach: () => geomEach,
  geomReduce: () => geomReduce,
  lineEach: () => lineEach,
  lineReduce: () => lineReduce,
  propEach: () => propEach,
  propReduce: () => propReduce,
  segmentEach: () => segmentEach,
  segmentReduce: () => segmentReduce,
});
function coordEach(geojson, callback, excludeWrapCoord) {
  if (geojson === null) return;
  var j,
    k,
    l,
    geometry2,
    stopG,
    coords,
    geometryMaybeCollection,
    wrapShrink = 0,
    coordIndex = 0,
    isGeometryCollection,
    type = geojson.type,
    isFeatureCollection = type === "FeatureCollection",
    isFeature = type === "Feature",
    stop = isFeatureCollection ? geojson.features.length : 1;
  for (var featureIndex = 0; featureIndex < stop; featureIndex++) {
    geometryMaybeCollection = isFeatureCollection
      ? geojson.features[featureIndex].geometry
      : isFeature
        ? geojson.geometry
        : geojson;
    isGeometryCollection = geometryMaybeCollection
      ? geometryMaybeCollection.type === "GeometryCollection"
      : false;
    stopG = isGeometryCollection
      ? geometryMaybeCollection.geometries.length
      : 1;
    for (var geomIndex = 0; geomIndex < stopG; geomIndex++) {
      var multiFeatureIndex = 0;
      var geometryIndex = 0;
      geometry2 = isGeometryCollection
        ? geometryMaybeCollection.geometries[geomIndex]
        : geometryMaybeCollection;
      if (geometry2 === null) continue;
      coords = geometry2.coordinates;
      var geomType = geometry2.type;
      wrapShrink =
        excludeWrapCoord &&
        (geomType === "Polygon" || geomType === "MultiPolygon")
          ? 1
          : 0;
      switch (geomType) {
        case null:
          break;
        case "Point":
          if (
            callback(
              coords,
              coordIndex,
              featureIndex,
              multiFeatureIndex,
              geometryIndex,
            ) === false
          )
            return false;
          coordIndex++;
          multiFeatureIndex++;
          break;
        case "LineString":
        case "MultiPoint":
          for (j = 0; j < coords.length; j++) {
            if (
              callback(
                coords[j],
                coordIndex,
                featureIndex,
                multiFeatureIndex,
                geometryIndex,
              ) === false
            )
              return false;
            coordIndex++;
            if (geomType === "MultiPoint") multiFeatureIndex++;
          }
          if (geomType === "LineString") multiFeatureIndex++;
          break;
        case "Polygon":
        case "MultiLineString":
          for (j = 0; j < coords.length; j++) {
            for (k = 0; k < coords[j].length - wrapShrink; k++) {
              if (
                callback(
                  coords[j][k],
                  coordIndex,
                  featureIndex,
                  multiFeatureIndex,
                  geometryIndex,
                ) === false
              )
                return false;
              coordIndex++;
            }
            if (geomType === "MultiLineString") multiFeatureIndex++;
            if (geomType === "Polygon") geometryIndex++;
          }
          if (geomType === "Polygon") multiFeatureIndex++;
          break;
        case "MultiPolygon":
          for (j = 0; j < coords.length; j++) {
            geometryIndex = 0;
            for (k = 0; k < coords[j].length; k++) {
              for (l = 0; l < coords[j][k].length - wrapShrink; l++) {
                if (
                  callback(
                    coords[j][k][l],
                    coordIndex,
                    featureIndex,
                    multiFeatureIndex,
                    geometryIndex,
                  ) === false
                )
                  return false;
                coordIndex++;
              }
              geometryIndex++;
            }
            multiFeatureIndex++;
          }
          break;
        case "GeometryCollection":
          for (j = 0; j < geometry2.geometries.length; j++)
            if (
              coordEach(geometry2.geometries[j], callback, excludeWrapCoord) ===
              false
            )
              return false;
          break;
        default:
          throw new Error("Unknown Geometry Type");
      }
    }
  }
}
function coordReduce(geojson, callback, initialValue, excludeWrapCoord) {
  var previousValue = initialValue;
  coordEach(
    geojson,
    function (
      currentCoord,
      coordIndex,
      featureIndex,
      multiFeatureIndex,
      geometryIndex,
    ) {
      if (coordIndex === 0 && initialValue === void 0)
        previousValue = currentCoord;
      else
        previousValue = callback(
          previousValue,
          currentCoord,
          coordIndex,
          featureIndex,
          multiFeatureIndex,
          geometryIndex,
        );
    },
    excludeWrapCoord,
  );
  return previousValue;
}
function propEach(geojson, callback) {
  var i;
  switch (geojson.type) {
    case "FeatureCollection":
      for (i = 0; i < geojson.features.length; i++) {
        if (callback(geojson.features[i].properties, i) === false) break;
      }
      break;
    case "Feature":
      callback(geojson.properties, 0);
      break;
  }
}
function propReduce(geojson, callback, initialValue) {
  var previousValue = initialValue;
  propEach(geojson, function (currentProperties, featureIndex) {
    if (featureIndex === 0 && initialValue === void 0)
      previousValue = currentProperties;
    else
      previousValue = callback(previousValue, currentProperties, featureIndex);
  });
  return previousValue;
}
function featureEach(geojson, callback) {
  if (geojson.type === "Feature") {
    callback(geojson, 0);
  } else if (geojson.type === "FeatureCollection") {
    for (var i = 0; i < geojson.features.length; i++) {
      if (callback(geojson.features[i], i) === false) break;
    }
  }
}
function featureReduce(geojson, callback, initialValue) {
  var previousValue = initialValue;
  featureEach(geojson, function (currentFeature, featureIndex) {
    if (featureIndex === 0 && initialValue === void 0)
      previousValue = currentFeature;
    else previousValue = callback(previousValue, currentFeature, featureIndex);
  });
  return previousValue;
}
function coordAll(geojson) {
  var coords = [];
  coordEach(geojson, function (coord) {
    coords.push(coord);
  });
  return coords;
}
function geomEach(geojson, callback) {
  var i,
    j,
    g,
    geometry2,
    stopG,
    geometryMaybeCollection,
    isGeometryCollection,
    featureProperties,
    featureBBox,
    featureId,
    featureIndex = 0,
    isFeatureCollection = geojson.type === "FeatureCollection",
    isFeature = geojson.type === "Feature",
    stop = isFeatureCollection ? geojson.features.length : 1;
  for (i = 0; i < stop; i++) {
    geometryMaybeCollection = isFeatureCollection
      ? geojson.features[i].geometry
      : isFeature
        ? geojson.geometry
        : geojson;
    featureProperties = isFeatureCollection
      ? geojson.features[i].properties
      : isFeature
        ? geojson.properties
        : {};
    featureBBox = isFeatureCollection
      ? geojson.features[i].bbox
      : isFeature
        ? geojson.bbox
        : void 0;
    featureId = isFeatureCollection
      ? geojson.features[i].id
      : isFeature
        ? geojson.id
        : void 0;
    isGeometryCollection = geometryMaybeCollection
      ? geometryMaybeCollection.type === "GeometryCollection"
      : false;
    stopG = isGeometryCollection
      ? geometryMaybeCollection.geometries.length
      : 1;
    for (g = 0; g < stopG; g++) {
      geometry2 = isGeometryCollection
        ? geometryMaybeCollection.geometries[g]
        : geometryMaybeCollection;
      if (geometry2 === null) {
        if (
          callback(
            null,
            featureIndex,
            featureProperties,
            featureBBox,
            featureId,
          ) === false
        )
          return false;
        continue;
      }
      switch (geometry2.type) {
        case "Point":
        case "LineString":
        case "MultiPoint":
        case "Polygon":
        case "MultiLineString":
        case "MultiPolygon": {
          if (
            callback(
              geometry2,
              featureIndex,
              featureProperties,
              featureBBox,
              featureId,
            ) === false
          )
            return false;
          break;
        }
        case "GeometryCollection": {
          for (j = 0; j < geometry2.geometries.length; j++) {
            if (
              callback(
                geometry2.geometries[j],
                featureIndex,
                featureProperties,
                featureBBox,
                featureId,
              ) === false
            )
              return false;
          }
          break;
        }
        default:
          throw new Error("Unknown Geometry Type");
      }
    }
    featureIndex++;
  }
}
function geomReduce(geojson, callback, initialValue) {
  var previousValue = initialValue;
  geomEach(
    geojson,
    function (
      currentGeometry,
      featureIndex,
      featureProperties,
      featureBBox,
      featureId,
    ) {
      if (featureIndex === 0 && initialValue === void 0)
        previousValue = currentGeometry;
      else
        previousValue = callback(
          previousValue,
          currentGeometry,
          featureIndex,
          featureProperties,
          featureBBox,
          featureId,
        );
    },
  );
  return previousValue;
}
function flattenEach(geojson, callback) {
  geomEach(geojson, function (geometry2, featureIndex, properties, bbox, id) {
    var type = geometry2 === null ? null : geometry2.type;
    switch (type) {
      case null:
      case "Point":
      case "LineString":
      case "Polygon":
        if (
          callback(
            feature(geometry2, properties, { bbox, id }),
            featureIndex,
            0,
          ) === false
        )
          return false;
        return;
    }
    var geomType;
    switch (type) {
      case "MultiPoint":
        geomType = "Point";
        break;
      case "MultiLineString":
        geomType = "LineString";
        break;
      case "MultiPolygon":
        geomType = "Polygon";
        break;
    }
    for (
      var multiFeatureIndex = 0;
      multiFeatureIndex < geometry2.coordinates.length;
      multiFeatureIndex++
    ) {
      var coordinate = geometry2.coordinates[multiFeatureIndex];
      var geom = {
        type: geomType,
        coordinates: coordinate,
      };
      if (
        callback(feature(geom, properties), featureIndex, multiFeatureIndex) ===
        false
      )
        return false;
    }
  });
}
function flattenReduce(geojson, callback, initialValue) {
  var previousValue = initialValue;
  flattenEach(
    geojson,
    function (currentFeature, featureIndex, multiFeatureIndex) {
      if (
        featureIndex === 0 &&
        multiFeatureIndex === 0 &&
        initialValue === void 0
      )
        previousValue = currentFeature;
      else
        previousValue = callback(
          previousValue,
          currentFeature,
          featureIndex,
          multiFeatureIndex,
        );
    },
  );
  return previousValue;
}
function segmentEach(geojson, callback) {
  flattenEach(geojson, function (feature2, featureIndex, multiFeatureIndex) {
    var segmentIndex = 0;
    if (!feature2.geometry) return;
    var type = feature2.geometry.type;
    if (type === "Point" || type === "MultiPoint") return;
    var previousCoords;
    var previousFeatureIndex = 0;
    var previousMultiIndex = 0;
    var prevGeomIndex = 0;
    if (
      coordEach(
        feature2,
        function (
          currentCoord,
          coordIndex,
          featureIndexCoord,
          multiPartIndexCoord,
          geometryIndex,
        ) {
          if (
            previousCoords === void 0 ||
            featureIndex > previousFeatureIndex ||
            multiPartIndexCoord > previousMultiIndex ||
            geometryIndex > prevGeomIndex
          ) {
            previousCoords = currentCoord;
            previousFeatureIndex = featureIndex;
            previousMultiIndex = multiPartIndexCoord;
            prevGeomIndex = geometryIndex;
            segmentIndex = 0;
            return;
          }
          var currentSegment = lineString(
            [previousCoords, currentCoord],
            feature2.properties,
          );
          if (
            callback(
              currentSegment,
              featureIndex,
              multiFeatureIndex,
              geometryIndex,
              segmentIndex,
            ) === false
          )
            return false;
          segmentIndex++;
          previousCoords = currentCoord;
        },
      ) === false
    )
      return false;
  });
}
function segmentReduce(geojson, callback, initialValue) {
  var previousValue = initialValue;
  var started = false;
  segmentEach(
    geojson,
    function (
      currentSegment,
      featureIndex,
      multiFeatureIndex,
      geometryIndex,
      segmentIndex,
    ) {
      if (started === false && initialValue === void 0)
        previousValue = currentSegment;
      else
        previousValue = callback(
          previousValue,
          currentSegment,
          featureIndex,
          multiFeatureIndex,
          geometryIndex,
          segmentIndex,
        );
      started = true;
    },
  );
  return previousValue;
}
function lineEach(geojson, callback) {
  if (!geojson) throw new Error("geojson is required");
  flattenEach(geojson, function (feature2, featureIndex, multiFeatureIndex) {
    if (feature2.geometry === null) return;
    var type = feature2.geometry.type;
    var coords = feature2.geometry.coordinates;
    switch (type) {
      case "LineString":
        if (callback(feature2, featureIndex, multiFeatureIndex, 0, 0) === false)
          return false;
        break;
      case "Polygon":
        for (
          var geometryIndex = 0;
          geometryIndex < coords.length;
          geometryIndex++
        ) {
          if (
            callback(
              lineString(coords[geometryIndex], feature2.properties),
              featureIndex,
              multiFeatureIndex,
              geometryIndex,
            ) === false
          )
            return false;
        }
        break;
    }
  });
}
function lineReduce(geojson, callback, initialValue) {
  var previousValue = initialValue;
  lineEach(
    geojson,
    function (currentLine, featureIndex, multiFeatureIndex, geometryIndex) {
      if (featureIndex === 0 && initialValue === void 0)
        previousValue = currentLine;
      else
        previousValue = callback(
          previousValue,
          currentLine,
          featureIndex,
          multiFeatureIndex,
          geometryIndex,
        );
    },
  );
  return previousValue;
}
function findSegment(geojson, options) {
  options = options || {};
  if (!isObject(options)) throw new Error("options is invalid");
  var featureIndex = options.featureIndex || 0;
  var multiFeatureIndex = options.multiFeatureIndex || 0;
  var geometryIndex = options.geometryIndex || 0;
  var segmentIndex = options.segmentIndex || 0;
  var properties = options.properties;
  var geometry2;
  switch (geojson.type) {
    case "FeatureCollection":
      if (featureIndex < 0)
        featureIndex = geojson.features.length + featureIndex;
      properties = properties || geojson.features[featureIndex].properties;
      geometry2 = geojson.features[featureIndex].geometry;
      break;
    case "Feature":
      properties = properties || geojson.properties;
      geometry2 = geojson.geometry;
      break;
    case "Point":
    case "MultiPoint":
      return null;
    case "LineString":
    case "Polygon":
    case "MultiLineString":
    case "MultiPolygon":
      geometry2 = geojson;
      break;
    default:
      throw new Error("geojson is invalid");
  }
  if (geometry2 === null) return null;
  var coords = geometry2.coordinates;
  switch (geometry2.type) {
    case "Point":
    case "MultiPoint":
      return null;
    case "LineString":
      if (segmentIndex < 0) segmentIndex = coords.length + segmentIndex - 1;
      return lineString(
        [coords[segmentIndex], coords[segmentIndex + 1]],
        properties,
        options,
      );
    case "Polygon":
      if (geometryIndex < 0) geometryIndex = coords.length + geometryIndex;
      if (segmentIndex < 0)
        segmentIndex = coords[geometryIndex].length + segmentIndex - 1;
      return lineString(
        [
          coords[geometryIndex][segmentIndex],
          coords[geometryIndex][segmentIndex + 1],
        ],
        properties,
        options,
      );
    case "MultiLineString":
      if (multiFeatureIndex < 0)
        multiFeatureIndex = coords.length + multiFeatureIndex;
      if (segmentIndex < 0)
        segmentIndex = coords[multiFeatureIndex].length + segmentIndex - 1;
      return lineString(
        [
          coords[multiFeatureIndex][segmentIndex],
          coords[multiFeatureIndex][segmentIndex + 1],
        ],
        properties,
        options,
      );
    case "MultiPolygon":
      if (multiFeatureIndex < 0)
        multiFeatureIndex = coords.length + multiFeatureIndex;
      if (geometryIndex < 0)
        geometryIndex = coords[multiFeatureIndex].length + geometryIndex;
      if (segmentIndex < 0)
        segmentIndex =
          coords[multiFeatureIndex][geometryIndex].length - segmentIndex - 1;
      return lineString(
        [
          coords[multiFeatureIndex][geometryIndex][segmentIndex],
          coords[multiFeatureIndex][geometryIndex][segmentIndex + 1],
        ],
        properties,
        options,
      );
  }
  throw new Error("geojson is invalid");
}
function findPoint(geojson, options) {
  options = options || {};
  if (!isObject(options)) throw new Error("options is invalid");
  var featureIndex = options.featureIndex || 0;
  var multiFeatureIndex = options.multiFeatureIndex || 0;
  var geometryIndex = options.geometryIndex || 0;
  var coordIndex = options.coordIndex || 0;
  var properties = options.properties;
  var geometry2;
  switch (geojson.type) {
    case "FeatureCollection":
      if (featureIndex < 0)
        featureIndex = geojson.features.length + featureIndex;
      properties = properties || geojson.features[featureIndex].properties;
      geometry2 = geojson.features[featureIndex].geometry;
      break;
    case "Feature":
      properties = properties || geojson.properties;
      geometry2 = geojson.geometry;
      break;
    case "Point":
    case "MultiPoint":
      return null;
    case "LineString":
    case "Polygon":
    case "MultiLineString":
    case "MultiPolygon":
      geometry2 = geojson;
      break;
    default:
      throw new Error("geojson is invalid");
  }
  if (geometry2 === null) return null;
  var coords = geometry2.coordinates;
  switch (geometry2.type) {
    case "Point":
      return point(coords, properties, options);
    case "MultiPoint":
      if (multiFeatureIndex < 0)
        multiFeatureIndex = coords.length + multiFeatureIndex;
      return point(coords[multiFeatureIndex], properties, options);
    case "LineString":
      if (coordIndex < 0) coordIndex = coords.length + coordIndex;
      return point(coords[coordIndex], properties, options);
    case "Polygon":
      if (geometryIndex < 0) geometryIndex = coords.length + geometryIndex;
      if (coordIndex < 0)
        coordIndex = coords[geometryIndex].length + coordIndex;
      return point(coords[geometryIndex][coordIndex], properties, options);
    case "MultiLineString":
      if (multiFeatureIndex < 0)
        multiFeatureIndex = coords.length + multiFeatureIndex;
      if (coordIndex < 0)
        coordIndex = coords[multiFeatureIndex].length + coordIndex;
      return point(coords[multiFeatureIndex][coordIndex], properties, options);
    case "MultiPolygon":
      if (multiFeatureIndex < 0)
        multiFeatureIndex = coords.length + multiFeatureIndex;
      if (geometryIndex < 0)
        geometryIndex = coords[multiFeatureIndex].length + geometryIndex;
      if (coordIndex < 0)
        coordIndex =
          coords[multiFeatureIndex][geometryIndex].length - coordIndex;
      return point(
        coords[multiFeatureIndex][geometryIndex][coordIndex],
        properties,
        options,
      );
  }
  throw new Error("geojson is invalid");
}

// node_modules/@turf/invariant/dist/es/index.js
var es_exports3 = {};
__export(es_exports3, {
  collectionOf: () => collectionOf,
  containsNumber: () => containsNumber,
  featureOf: () => featureOf,
  geojsonType: () => geojsonType,
  getCoord: () => getCoord,
  getCoords: () => getCoords,
  getGeom: () => getGeom,
  getType: () => getType,
});
function getCoord(coord) {
  if (!coord) {
    throw new Error("coord is required");
  }
  if (!Array.isArray(coord)) {
    if (
      coord.type === "Feature" &&
      coord.geometry !== null &&
      coord.geometry.type === "Point"
    ) {
      return coord.geometry.coordinates;
    }
    if (coord.type === "Point") {
      return coord.coordinates;
    }
  }
  if (
    Array.isArray(coord) &&
    coord.length >= 2 &&
    !Array.isArray(coord[0]) &&
    !Array.isArray(coord[1])
  ) {
    return coord;
  }
  throw new Error("coord must be GeoJSON Point or an Array of numbers");
}
function getCoords(coords) {
  if (Array.isArray(coords)) {
    return coords;
  }
  if (coords.type === "Feature") {
    if (coords.geometry !== null) {
      return coords.geometry.coordinates;
    }
  } else {
    if (coords.coordinates) {
      return coords.coordinates;
    }
  }
  throw new Error(
    "coords must be GeoJSON Feature, Geometry Object or an Array",
  );
}
function containsNumber(coordinates) {
  if (
    coordinates.length > 1 &&
    isNumber(coordinates[0]) &&
    isNumber(coordinates[1])
  ) {
    return true;
  }
  if (Array.isArray(coordinates[0]) && coordinates[0].length) {
    return containsNumber(coordinates[0]);
  }
  throw new Error("coordinates must only contain numbers");
}
function geojsonType(value, type, name) {
  if (!type || !name) {
    throw new Error("type and name required");
  }
  if (!value || value.type !== type) {
    throw new Error(
      "Invalid input to " +
        name +
        ": must be a " +
        type +
        ", given " +
        value.type,
    );
  }
}
function featureOf(feature2, type, name) {
  if (!feature2) {
    throw new Error("No feature passed");
  }
  if (!name) {
    throw new Error(".featureOf() requires a name");
  }
  if (!feature2 || feature2.type !== "Feature" || !feature2.geometry) {
    throw new Error(
      "Invalid input to " + name + ", Feature with geometry required",
    );
  }
  if (!feature2.geometry || feature2.geometry.type !== type) {
    throw new Error(
      "Invalid input to " +
        name +
        ": must be a " +
        type +
        ", given " +
        feature2.geometry.type,
    );
  }
}
function collectionOf(featureCollection2, type, name) {
  if (!featureCollection2) {
    throw new Error("No featureCollection passed");
  }
  if (!name) {
    throw new Error(".collectionOf() requires a name");
  }
  if (!featureCollection2 || featureCollection2.type !== "FeatureCollection") {
    throw new Error(
      "Invalid input to " + name + ", FeatureCollection required",
    );
  }
  for (var _i = 0, _a = featureCollection2.features; _i < _a.length; _i++) {
    var feature2 = _a[_i];
    if (!feature2 || feature2.type !== "Feature" || !feature2.geometry) {
      throw new Error(
        "Invalid input to " + name + ", Feature with geometry required",
      );
    }
    if (!feature2.geometry || feature2.geometry.type !== type) {
      throw new Error(
        "Invalid input to " +
          name +
          ": must be a " +
          type +
          ", given " +
          feature2.geometry.type,
      );
    }
  }
}
function getGeom(geojson) {
  if (geojson.type === "Feature") {
    return geojson.geometry;
  }
  return geojson;
}
function getType(geojson, _name) {
  if (geojson.type === "FeatureCollection") {
    return "FeatureCollection";
  }
  if (geojson.type === "GeometryCollection") {
    return "GeometryCollection";
  }
  if (geojson.type === "Feature" && geojson.geometry !== null) {
    return geojson.geometry.type;
  }
  return geojson.type;
}

// node_modules/@turf/centroid/dist/es/index.js
function centroid(geojson, options) {
  if (options === void 0) {
    options = {};
  }
  var xSum = 0;
  var ySum = 0;
  var len = 0;
  coordEach(
    geojson,
    function (coord) {
      xSum += coord[0];
      ySum += coord[1];
      len++;
    },
    true,
  );
  return point([xSum / len, ySum / len], options.properties);
}
var es_default = centroid;

// node_modules/@turf/area/dist/es/index.js
var RADIUS = 6378137;
function area(geojson) {
  return geomReduce(
    geojson,
    function (value, geom) {
      return value + calculateArea(geom);
    },
    0,
  );
}
function calculateArea(geom) {
  var total = 0;
  var i;
  switch (geom.type) {
    case "Polygon":
      return polygonArea(geom.coordinates);
    case "MultiPolygon":
      for (i = 0; i < geom.coordinates.length; i++) {
        total += polygonArea(geom.coordinates[i]);
      }
      return total;
    case "Point":
    case "MultiPoint":
    case "LineString":
    case "MultiLineString":
      return 0;
  }
  return 0;
}
function polygonArea(coords) {
  var total = 0;
  if (coords && coords.length > 0) {
    total += Math.abs(ringArea(coords[0]));
    for (var i = 1; i < coords.length; i++) {
      total -= Math.abs(ringArea(coords[i]));
    }
  }
  return total;
}
function ringArea(coords) {
  var p1;
  var p2;
  var p3;
  var lowerIndex;
  var middleIndex;
  var upperIndex;
  var i;
  var total = 0;
  var coordsLength = coords.length;
  if (coordsLength > 2) {
    for (i = 0; i < coordsLength; i++) {
      if (i === coordsLength - 2) {
        lowerIndex = coordsLength - 2;
        middleIndex = coordsLength - 1;
        upperIndex = 0;
      } else if (i === coordsLength - 1) {
        lowerIndex = coordsLength - 1;
        middleIndex = 0;
        upperIndex = 1;
      } else {
        lowerIndex = i;
        middleIndex = i + 1;
        upperIndex = i + 2;
      }
      p1 = coords[lowerIndex];
      p2 = coords[middleIndex];
      p3 = coords[upperIndex];
      total += (rad(p3[0]) - rad(p1[0])) * Math.sin(rad(p2[1]));
    }
    total = (total * RADIUS * RADIUS) / 2;
  }
  return total;
}
function rad(num) {
  return (num * Math.PI) / 180;
}

// node_modules/d3-voronoi/src/constant.js
function constant_default(x2) {
  return function () {
    return x2;
  };
}

// node_modules/d3-voronoi/src/point.js
function x(d) {
  return d[0];
}
function y(d) {
  return d[1];
}

// node_modules/d3-voronoi/src/RedBlackTree.js
function RedBlackTree() {
  this._ = null;
}
function RedBlackNode(node) {
  node.U = // parent node
    node.C = // color - true for red, false for black
    node.L = // left node
    node.R = // right node
    node.P = // previous node
    node.N =
      null;
}
RedBlackTree.prototype = {
  constructor: RedBlackTree,
  insert: function (after, node) {
    var parent, grandpa, uncle;
    if (after) {
      node.P = after;
      node.N = after.N;
      if (after.N) after.N.P = node;
      after.N = node;
      if (after.R) {
        after = after.R;
        while (after.L) after = after.L;
        after.L = node;
      } else {
        after.R = node;
      }
      parent = after;
    } else if (this._) {
      after = RedBlackFirst(this._);
      node.P = null;
      node.N = after;
      after.P = after.L = node;
      parent = after;
    } else {
      node.P = node.N = null;
      this._ = node;
      parent = null;
    }
    node.L = node.R = null;
    node.U = parent;
    node.C = true;
    after = node;
    while (parent && parent.C) {
      grandpa = parent.U;
      if (parent === grandpa.L) {
        uncle = grandpa.R;
        if (uncle && uncle.C) {
          parent.C = uncle.C = false;
          grandpa.C = true;
          after = grandpa;
        } else {
          if (after === parent.R) {
            RedBlackRotateLeft(this, parent);
            after = parent;
            parent = after.U;
          }
          parent.C = false;
          grandpa.C = true;
          RedBlackRotateRight(this, grandpa);
        }
      } else {
        uncle = grandpa.L;
        if (uncle && uncle.C) {
          parent.C = uncle.C = false;
          grandpa.C = true;
          after = grandpa;
        } else {
          if (after === parent.L) {
            RedBlackRotateRight(this, parent);
            after = parent;
            parent = after.U;
          }
          parent.C = false;
          grandpa.C = true;
          RedBlackRotateLeft(this, grandpa);
        }
      }
      parent = after.U;
    }
    this._.C = false;
  },
  remove: function (node) {
    if (node.N) node.N.P = node.P;
    if (node.P) node.P.N = node.N;
    node.N = node.P = null;
    var parent = node.U,
      sibling,
      left = node.L,
      right = node.R,
      next,
      red;
    if (!left) next = right;
    else if (!right) next = left;
    else next = RedBlackFirst(right);
    if (parent) {
      if (parent.L === node) parent.L = next;
      else parent.R = next;
    } else {
      this._ = next;
    }
    if (left && right) {
      red = next.C;
      next.C = node.C;
      next.L = left;
      left.U = next;
      if (next !== right) {
        parent = next.U;
        next.U = node.U;
        node = next.R;
        parent.L = node;
        next.R = right;
        right.U = next;
      } else {
        next.U = parent;
        parent = next;
        node = next.R;
      }
    } else {
      red = node.C;
      node = next;
    }
    if (node) node.U = parent;
    if (red) return;
    if (node && node.C) {
      node.C = false;
      return;
    }
    do {
      if (node === this._) break;
      if (node === parent.L) {
        sibling = parent.R;
        if (sibling.C) {
          sibling.C = false;
          parent.C = true;
          RedBlackRotateLeft(this, parent);
          sibling = parent.R;
        }
        if ((sibling.L && sibling.L.C) || (sibling.R && sibling.R.C)) {
          if (!sibling.R || !sibling.R.C) {
            sibling.L.C = false;
            sibling.C = true;
            RedBlackRotateRight(this, sibling);
            sibling = parent.R;
          }
          sibling.C = parent.C;
          parent.C = sibling.R.C = false;
          RedBlackRotateLeft(this, parent);
          node = this._;
          break;
        }
      } else {
        sibling = parent.L;
        if (sibling.C) {
          sibling.C = false;
          parent.C = true;
          RedBlackRotateRight(this, parent);
          sibling = parent.L;
        }
        if ((sibling.L && sibling.L.C) || (sibling.R && sibling.R.C)) {
          if (!sibling.L || !sibling.L.C) {
            sibling.R.C = false;
            sibling.C = true;
            RedBlackRotateLeft(this, sibling);
            sibling = parent.L;
          }
          sibling.C = parent.C;
          parent.C = sibling.L.C = false;
          RedBlackRotateRight(this, parent);
          node = this._;
          break;
        }
      }
      sibling.C = true;
      node = parent;
      parent = parent.U;
    } while (!node.C);
    if (node) node.C = false;
  },
};
function RedBlackRotateLeft(tree, node) {
  var p = node,
    q = node.R,
    parent = p.U;
  if (parent) {
    if (parent.L === p) parent.L = q;
    else parent.R = q;
  } else {
    tree._ = q;
  }
  q.U = parent;
  p.U = q;
  p.R = q.L;
  if (p.R) p.R.U = p;
  q.L = p;
}
function RedBlackRotateRight(tree, node) {
  var p = node,
    q = node.L,
    parent = p.U;
  if (parent) {
    if (parent.L === p) parent.L = q;
    else parent.R = q;
  } else {
    tree._ = q;
  }
  q.U = parent;
  p.U = q;
  p.L = q.R;
  if (p.L) p.L.U = p;
  q.R = p;
}
function RedBlackFirst(node) {
  while (node.L) node = node.L;
  return node;
}
var RedBlackTree_default = RedBlackTree;

// node_modules/d3-voronoi/src/Edge.js
function createEdge(left, right, v0, v1) {
  var edge = [null, null],
    index2 = edges.push(edge) - 1;
  edge.left = left;
  edge.right = right;
  if (v0) setEdgeEnd(edge, left, right, v0);
  if (v1) setEdgeEnd(edge, right, left, v1);
  cells[left.index].halfedges.push(index2);
  cells[right.index].halfedges.push(index2);
  return edge;
}
function createBorderEdge(left, v0, v1) {
  var edge = [v0, v1];
  edge.left = left;
  return edge;
}
function setEdgeEnd(edge, left, right, vertex) {
  if (!edge[0] && !edge[1]) {
    edge[0] = vertex;
    edge.left = left;
    edge.right = right;
  } else if (edge.left === right) {
    edge[1] = vertex;
  } else {
    edge[0] = vertex;
  }
}
function clipEdge(edge, x0, y0, x1, y1) {
  var a = edge[0],
    b = edge[1],
    ax = a[0],
    ay = a[1],
    bx = b[0],
    by = b[1],
    t0 = 0,
    t1 = 1,
    dx = bx - ax,
    dy = by - ay,
    r;
  r = x0 - ax;
  if (!dx && r > 0) return;
  r /= dx;
  if (dx < 0) {
    if (r < t0) return;
    if (r < t1) t1 = r;
  } else if (dx > 0) {
    if (r > t1) return;
    if (r > t0) t0 = r;
  }
  r = x1 - ax;
  if (!dx && r < 0) return;
  r /= dx;
  if (dx < 0) {
    if (r > t1) return;
    if (r > t0) t0 = r;
  } else if (dx > 0) {
    if (r < t0) return;
    if (r < t1) t1 = r;
  }
  r = y0 - ay;
  if (!dy && r > 0) return;
  r /= dy;
  if (dy < 0) {
    if (r < t0) return;
    if (r < t1) t1 = r;
  } else if (dy > 0) {
    if (r > t1) return;
    if (r > t0) t0 = r;
  }
  r = y1 - ay;
  if (!dy && r < 0) return;
  r /= dy;
  if (dy < 0) {
    if (r > t1) return;
    if (r > t0) t0 = r;
  } else if (dy > 0) {
    if (r < t0) return;
    if (r < t1) t1 = r;
  }
  if (!(t0 > 0) && !(t1 < 1)) return true;
  if (t0 > 0) edge[0] = [ax + t0 * dx, ay + t0 * dy];
  if (t1 < 1) edge[1] = [ax + t1 * dx, ay + t1 * dy];
  return true;
}
function connectEdge(edge, x0, y0, x1, y1) {
  var v1 = edge[1];
  if (v1) return true;
  var v0 = edge[0],
    left = edge.left,
    right = edge.right,
    lx = left[0],
    ly = left[1],
    rx = right[0],
    ry = right[1],
    fx = (lx + rx) / 2,
    fy = (ly + ry) / 2,
    fm,
    fb;
  if (ry === ly) {
    if (fx < x0 || fx >= x1) return;
    if (lx > rx) {
      if (!v0) v0 = [fx, y0];
      else if (v0[1] >= y1) return;
      v1 = [fx, y1];
    } else {
      if (!v0) v0 = [fx, y1];
      else if (v0[1] < y0) return;
      v1 = [fx, y0];
    }
  } else {
    fm = (lx - rx) / (ry - ly);
    fb = fy - fm * fx;
    if (fm < -1 || fm > 1) {
      if (lx > rx) {
        if (!v0) v0 = [(y0 - fb) / fm, y0];
        else if (v0[1] >= y1) return;
        v1 = [(y1 - fb) / fm, y1];
      } else {
        if (!v0) v0 = [(y1 - fb) / fm, y1];
        else if (v0[1] < y0) return;
        v1 = [(y0 - fb) / fm, y0];
      }
    } else {
      if (ly < ry) {
        if (!v0) v0 = [x0, fm * x0 + fb];
        else if (v0[0] >= x1) return;
        v1 = [x1, fm * x1 + fb];
      } else {
        if (!v0) v0 = [x1, fm * x1 + fb];
        else if (v0[0] < x0) return;
        v1 = [x0, fm * x0 + fb];
      }
    }
  }
  edge[0] = v0;
  edge[1] = v1;
  return true;
}
function clipEdges(x0, y0, x1, y1) {
  var i = edges.length,
    edge;
  while (i--) {
    if (
      !connectEdge((edge = edges[i]), x0, y0, x1, y1) ||
      !clipEdge(edge, x0, y0, x1, y1) ||
      !(
        Math.abs(edge[0][0] - edge[1][0]) > epsilon ||
        Math.abs(edge[0][1] - edge[1][1]) > epsilon
      )
    ) {
      delete edges[i];
    }
  }
}

// node_modules/d3-voronoi/src/Cell.js
function createCell(site) {
  return (cells[site.index] = {
    site,
    halfedges: [],
  });
}
function cellHalfedgeAngle(cell, edge) {
  var site = cell.site,
    va = edge.left,
    vb = edge.right;
  if (site === vb) (vb = va), (va = site);
  if (vb) return Math.atan2(vb[1] - va[1], vb[0] - va[0]);
  if (site === va) (va = edge[1]), (vb = edge[0]);
  else (va = edge[0]), (vb = edge[1]);
  return Math.atan2(va[0] - vb[0], vb[1] - va[1]);
}
function cellHalfedgeStart(cell, edge) {
  return edge[+(edge.left !== cell.site)];
}
function cellHalfedgeEnd(cell, edge) {
  return edge[+(edge.left === cell.site)];
}
function sortCellHalfedges() {
  for (var i = 0, n = cells.length, cell, halfedges, j, m; i < n; ++i) {
    if ((cell = cells[i]) && (m = (halfedges = cell.halfedges).length)) {
      var index2 = new Array(m),
        array = new Array(m);
      for (j = 0; j < m; ++j)
        (index2[j] = j),
          (array[j] = cellHalfedgeAngle(cell, edges[halfedges[j]]));
      index2.sort(function (i2, j2) {
        return array[j2] - array[i2];
      });
      for (j = 0; j < m; ++j) array[j] = halfedges[index2[j]];
      for (j = 0; j < m; ++j) halfedges[j] = array[j];
    }
  }
}
function clipCells(x0, y0, x1, y1) {
  var nCells = cells.length,
    iCell,
    cell,
    site,
    iHalfedge,
    halfedges,
    nHalfedges,
    start,
    startX,
    startY,
    end,
    endX,
    endY,
    cover = true;
  for (iCell = 0; iCell < nCells; ++iCell) {
    if ((cell = cells[iCell])) {
      site = cell.site;
      halfedges = cell.halfedges;
      iHalfedge = halfedges.length;
      while (iHalfedge--) {
        if (!edges[halfedges[iHalfedge]]) {
          halfedges.splice(iHalfedge, 1);
        }
      }
      (iHalfedge = 0), (nHalfedges = halfedges.length);
      while (iHalfedge < nHalfedges) {
        (end = cellHalfedgeEnd(cell, edges[halfedges[iHalfedge]])),
          (endX = end[0]),
          (endY = end[1]);
        (start = cellHalfedgeStart(
          cell,
          edges[halfedges[++iHalfedge % nHalfedges]],
        )),
          (startX = start[0]),
          (startY = start[1]);
        if (
          Math.abs(endX - startX) > epsilon ||
          Math.abs(endY - startY) > epsilon
        ) {
          halfedges.splice(
            iHalfedge,
            0,
            edges.push(
              createBorderEdge(
                site,
                end,
                Math.abs(endX - x0) < epsilon && y1 - endY > epsilon
                  ? [x0, Math.abs(startX - x0) < epsilon ? startY : y1]
                  : Math.abs(endY - y1) < epsilon && x1 - endX > epsilon
                    ? [Math.abs(startY - y1) < epsilon ? startX : x1, y1]
                    : Math.abs(endX - x1) < epsilon && endY - y0 > epsilon
                      ? [x1, Math.abs(startX - x1) < epsilon ? startY : y0]
                      : Math.abs(endY - y0) < epsilon && endX - x0 > epsilon
                        ? [Math.abs(startY - y0) < epsilon ? startX : x0, y0]
                        : null,
              ),
            ) - 1,
          );
          ++nHalfedges;
        }
      }
      if (nHalfedges) cover = false;
    }
  }
  if (cover) {
    var dx,
      dy,
      d2,
      dc = Infinity;
    for (iCell = 0, cover = null; iCell < nCells; ++iCell) {
      if ((cell = cells[iCell])) {
        site = cell.site;
        dx = site[0] - x0;
        dy = site[1] - y0;
        d2 = dx * dx + dy * dy;
        if (d2 < dc) (dc = d2), (cover = cell);
      }
    }
    if (cover) {
      var v00 = [x0, y0],
        v01 = [x0, y1],
        v11 = [x1, y1],
        v10 = [x1, y0];
      cover.halfedges.push(
        edges.push(createBorderEdge((site = cover.site), v00, v01)) - 1,
        edges.push(createBorderEdge(site, v01, v11)) - 1,
        edges.push(createBorderEdge(site, v11, v10)) - 1,
        edges.push(createBorderEdge(site, v10, v00)) - 1,
      );
    }
  }
  for (iCell = 0; iCell < nCells; ++iCell) {
    if ((cell = cells[iCell])) {
      if (!cell.halfedges.length) {
        delete cells[iCell];
      }
    }
  }
}

// node_modules/d3-voronoi/src/Circle.js
var circlePool = [];
var firstCircle;
function Circle() {
  RedBlackNode(this);
  this.x = this.y = this.arc = this.site = this.cy = null;
}
function attachCircle(arc) {
  var lArc = arc.P,
    rArc = arc.N;
  if (!lArc || !rArc) return;
  var lSite = lArc.site,
    cSite = arc.site,
    rSite = rArc.site;
  if (lSite === rSite) return;
  var bx = cSite[0],
    by = cSite[1],
    ax = lSite[0] - bx,
    ay = lSite[1] - by,
    cx = rSite[0] - bx,
    cy = rSite[1] - by;
  var d = 2 * (ax * cy - ay * cx);
  if (d >= -epsilon2) return;
  var ha = ax * ax + ay * ay,
    hc = cx * cx + cy * cy,
    x2 = (cy * ha - ay * hc) / d,
    y2 = (ax * hc - cx * ha) / d;
  var circle = circlePool.pop() || new Circle();
  circle.arc = arc;
  circle.site = cSite;
  circle.x = x2 + bx;
  circle.y = (circle.cy = y2 + by) + Math.sqrt(x2 * x2 + y2 * y2);
  arc.circle = circle;
  var before = null,
    node = circles._;
  while (node) {
    if (circle.y < node.y || (circle.y === node.y && circle.x <= node.x)) {
      if (node.L) node = node.L;
      else {
        before = node.P;
        break;
      }
    } else {
      if (node.R) node = node.R;
      else {
        before = node;
        break;
      }
    }
  }
  circles.insert(before, circle);
  if (!before) firstCircle = circle;
}
function detachCircle(arc) {
  var circle = arc.circle;
  if (circle) {
    if (!circle.P) firstCircle = circle.N;
    circles.remove(circle);
    circlePool.push(circle);
    RedBlackNode(circle);
    arc.circle = null;
  }
}

// node_modules/d3-voronoi/src/Beach.js
var beachPool = [];
function Beach() {
  RedBlackNode(this);
  this.edge = this.site = this.circle = null;
}
function createBeach(site) {
  var beach = beachPool.pop() || new Beach();
  beach.site = site;
  return beach;
}
function detachBeach(beach) {
  detachCircle(beach);
  beaches.remove(beach);
  beachPool.push(beach);
  RedBlackNode(beach);
}
function removeBeach(beach) {
  var circle = beach.circle,
    x2 = circle.x,
    y2 = circle.cy,
    vertex = [x2, y2],
    previous = beach.P,
    next = beach.N,
    disappearing = [beach];
  detachBeach(beach);
  var lArc = previous;
  while (
    lArc.circle &&
    Math.abs(x2 - lArc.circle.x) < epsilon &&
    Math.abs(y2 - lArc.circle.cy) < epsilon
  ) {
    previous = lArc.P;
    disappearing.unshift(lArc);
    detachBeach(lArc);
    lArc = previous;
  }
  disappearing.unshift(lArc);
  detachCircle(lArc);
  var rArc = next;
  while (
    rArc.circle &&
    Math.abs(x2 - rArc.circle.x) < epsilon &&
    Math.abs(y2 - rArc.circle.cy) < epsilon
  ) {
    next = rArc.N;
    disappearing.push(rArc);
    detachBeach(rArc);
    rArc = next;
  }
  disappearing.push(rArc);
  detachCircle(rArc);
  var nArcs = disappearing.length,
    iArc;
  for (iArc = 1; iArc < nArcs; ++iArc) {
    rArc = disappearing[iArc];
    lArc = disappearing[iArc - 1];
    setEdgeEnd(rArc.edge, lArc.site, rArc.site, vertex);
  }
  lArc = disappearing[0];
  rArc = disappearing[nArcs - 1];
  rArc.edge = createEdge(lArc.site, rArc.site, null, vertex);
  attachCircle(lArc);
  attachCircle(rArc);
}
function addBeach(site) {
  var x2 = site[0],
    directrix = site[1],
    lArc,
    rArc,
    dxl,
    dxr,
    node = beaches._;
  while (node) {
    dxl = leftBreakPoint(node, directrix) - x2;
    if (dxl > epsilon) node = node.L;
    else {
      dxr = x2 - rightBreakPoint(node, directrix);
      if (dxr > epsilon) {
        if (!node.R) {
          lArc = node;
          break;
        }
        node = node.R;
      } else {
        if (dxl > -epsilon) {
          lArc = node.P;
          rArc = node;
        } else if (dxr > -epsilon) {
          lArc = node;
          rArc = node.N;
        } else {
          lArc = rArc = node;
        }
        break;
      }
    }
  }
  createCell(site);
  var newArc = createBeach(site);
  beaches.insert(lArc, newArc);
  if (!lArc && !rArc) return;
  if (lArc === rArc) {
    detachCircle(lArc);
    rArc = createBeach(lArc.site);
    beaches.insert(newArc, rArc);
    newArc.edge = rArc.edge = createEdge(lArc.site, newArc.site);
    attachCircle(lArc);
    attachCircle(rArc);
    return;
  }
  if (!rArc) {
    newArc.edge = createEdge(lArc.site, newArc.site);
    return;
  }
  detachCircle(lArc);
  detachCircle(rArc);
  var lSite = lArc.site,
    ax = lSite[0],
    ay = lSite[1],
    bx = site[0] - ax,
    by = site[1] - ay,
    rSite = rArc.site,
    cx = rSite[0] - ax,
    cy = rSite[1] - ay,
    d = 2 * (bx * cy - by * cx),
    hb = bx * bx + by * by,
    hc = cx * cx + cy * cy,
    vertex = [(cy * hb - by * hc) / d + ax, (bx * hc - cx * hb) / d + ay];
  setEdgeEnd(rArc.edge, lSite, rSite, vertex);
  newArc.edge = createEdge(lSite, site, null, vertex);
  rArc.edge = createEdge(site, rSite, null, vertex);
  attachCircle(lArc);
  attachCircle(rArc);
}
function leftBreakPoint(arc, directrix) {
  var site = arc.site,
    rfocx = site[0],
    rfocy = site[1],
    pby2 = rfocy - directrix;
  if (!pby2) return rfocx;
  var lArc = arc.P;
  if (!lArc) return -Infinity;
  site = lArc.site;
  var lfocx = site[0],
    lfocy = site[1],
    plby2 = lfocy - directrix;
  if (!plby2) return lfocx;
  var hl = lfocx - rfocx,
    aby2 = 1 / pby2 - 1 / plby2,
    b = hl / plby2;
  if (aby2)
    return (
      (-b +
        Math.sqrt(
          b * b -
            2 *
              aby2 *
              ((hl * hl) / (-2 * plby2) - lfocy + plby2 / 2 + rfocy - pby2 / 2),
        )) /
        aby2 +
      rfocx
    );
  return (rfocx + lfocx) / 2;
}
function rightBreakPoint(arc, directrix) {
  var rArc = arc.N;
  if (rArc) return leftBreakPoint(rArc, directrix);
  var site = arc.site;
  return site[1] === directrix ? site[0] : Infinity;
}

// node_modules/d3-voronoi/src/Diagram.js
var epsilon = 1e-6;
var epsilon2 = 1e-12;
var beaches;
var cells;
var circles;
var edges;
function triangleArea(a, b, c) {
  return (a[0] - c[0]) * (b[1] - a[1]) - (a[0] - b[0]) * (c[1] - a[1]);
}
function lexicographic(a, b) {
  return b[1] - a[1] || b[0] - a[0];
}
function Diagram(sites, extent) {
  var site = sites.sort(lexicographic).pop(),
    x2,
    y2,
    circle;
  edges = [];
  cells = new Array(sites.length);
  beaches = new RedBlackTree_default();
  circles = new RedBlackTree_default();
  while (true) {
    circle = firstCircle;
    if (
      site &&
      (!circle ||
        site[1] < circle.y ||
        (site[1] === circle.y && site[0] < circle.x))
    ) {
      if (site[0] !== x2 || site[1] !== y2) {
        addBeach(site);
        (x2 = site[0]), (y2 = site[1]);
      }
      site = sites.pop();
    } else if (circle) {
      removeBeach(circle.arc);
    } else {
      break;
    }
  }
  sortCellHalfedges();
  if (extent) {
    var x0 = +extent[0][0],
      y0 = +extent[0][1],
      x1 = +extent[1][0],
      y1 = +extent[1][1];
    clipEdges(x0, y0, x1, y1);
    clipCells(x0, y0, x1, y1);
  }
  this.edges = edges;
  this.cells = cells;
  beaches = circles = edges = cells = null;
}
Diagram.prototype = {
  constructor: Diagram,
  polygons: function () {
    var edges2 = this.edges;
    return this.cells.map(function (cell) {
      var polygon2 = cell.halfedges.map(function (i) {
        return cellHalfedgeStart(cell, edges2[i]);
      });
      polygon2.data = cell.site.data;
      return polygon2;
    });
  },
  triangles: function () {
    var triangles = [],
      edges2 = this.edges;
    this.cells.forEach(function (cell, i) {
      if (!(m = (halfedges = cell.halfedges).length)) return;
      var site = cell.site,
        halfedges,
        j = -1,
        m,
        s0,
        e1 = edges2[halfedges[m - 1]],
        s1 = e1.left === site ? e1.right : e1.left;
      while (++j < m) {
        s0 = s1;
        e1 = edges2[halfedges[j]];
        s1 = e1.left === site ? e1.right : e1.left;
        if (
          s0 &&
          s1 &&
          i < s0.index &&
          i < s1.index &&
          triangleArea(site, s0, s1) < 0
        ) {
          triangles.push([site.data, s0.data, s1.data]);
        }
      }
    });
    return triangles;
  },
  links: function () {
    return this.edges
      .filter(function (edge) {
        return edge.right;
      })
      .map(function (edge) {
        return {
          source: edge.left.data,
          target: edge.right.data,
        };
      });
  },
  find: function (x2, y2, radius) {
    var that = this,
      i0,
      i1 = that._found || 0,
      n = that.cells.length,
      cell;
    while (!(cell = that.cells[i1])) if (++i1 >= n) return null;
    var dx = x2 - cell.site[0],
      dy = y2 - cell.site[1],
      d2 = dx * dx + dy * dy;
    do {
      (cell = that.cells[(i0 = i1)]), (i1 = null);
      cell.halfedges.forEach(function (e) {
        var edge = that.edges[e],
          v = edge.left;
        if ((v === cell.site || !v) && !(v = edge.right)) return;
        var vx = x2 - v[0],
          vy = y2 - v[1],
          v2 = vx * vx + vy * vy;
        if (v2 < d2) (d2 = v2), (i1 = v.index);
      });
    } while (i1 !== null);
    that._found = i0;
    return radius == null || d2 <= radius * radius ? cell.site : null;
  },
};

// node_modules/d3-voronoi/src/voronoi.js
function voronoi_default() {
  var x2 = x,
    y2 = y,
    extent = null;
  function voronoi2(data) {
    return new Diagram(
      data.map(function (d, i) {
        var s = [
          Math.round(x2(d, i, data) / epsilon) * epsilon,
          Math.round(y2(d, i, data) / epsilon) * epsilon,
        ];
        s.index = i;
        s.data = d;
        return s;
      }),
      extent,
    );
  }
  voronoi2.polygons = function (data) {
    return voronoi2(data).polygons();
  };
  voronoi2.links = function (data) {
    return voronoi2(data).links();
  };
  voronoi2.triangles = function (data) {
    return voronoi2(data).triangles();
  };
  voronoi2.x = function (_) {
    return arguments.length
      ? ((x2 = typeof _ === "function" ? _ : constant_default(+_)), voronoi2)
      : x2;
  };
  voronoi2.y = function (_) {
    return arguments.length
      ? ((y2 = typeof _ === "function" ? _ : constant_default(+_)), voronoi2)
      : y2;
  };
  voronoi2.extent = function (_) {
    return arguments.length
      ? ((extent =
          _ == null
            ? null
            : [
                [+_[0][0], +_[0][1]],
                [+_[1][0], +_[1][1]],
              ]),
        voronoi2)
      : extent && [
          [extent[0][0], extent[0][1]],
          [extent[1][0], extent[1][1]],
        ];
  };
  voronoi2.size = function (_) {
    return arguments.length
      ? ((extent =
          _ == null
            ? null
            : [
                [0, 0],
                [+_[0], +_[1]],
              ]),
        voronoi2)
      : extent && [extent[1][0] - extent[0][0], extent[1][1] - extent[0][1]];
  };
  return voronoi2;
}

// node_modules/@turf/voronoi/dist/es/index.js
function coordsToPolygon(coords) {
  coords = coords.slice();
  coords.push(coords[0]);
  return polygon([coords]);
}
function voronoi(points2, options) {
  options = options || {};
  if (!isObject(options)) throw new Error("options is invalid");
  var bbox = options.bbox || [-180, -85, 180, 85];
  if (!points2) throw new Error("points is required");
  if (!Array.isArray(bbox)) throw new Error("bbox is invalid");
  collectionOf(points2, "Point", "points");
  return featureCollection(
    voronoi_default()
      .x(function (feature2) {
        return feature2.geometry.coordinates[0];
      })
      .y(function (feature2) {
        return feature2.geometry.coordinates[1];
      })
      .extent([
        [bbox[0], bbox[1]],
        [bbox[2], bbox[3]],
      ])
      .polygons(points2.features)
      .map(coordsToPolygon),
  );
}
var es_default2 = voronoi;

// node_modules/@turf/random/dist/es/index.js
var es_exports4 = {};
__export(es_exports4, {
  randomLineString: () => randomLineString,
  randomPoint: () => randomPoint,
  randomPolygon: () => randomPolygon,
  randomPosition: () => randomPosition,
});
var __spreadArrays = function () {
  for (var s = 0, i = 0, il = arguments.length; i < il; i++)
    s += arguments[i].length;
  for (var r = Array(s), k = 0, i = 0; i < il; i++)
    for (var a = arguments[i], j = 0, jl = a.length; j < jl; j++, k++)
      r[k] = a[j];
  return r;
};
function randomPosition(bbox) {
  if (Array.isArray(bbox)) {
    return coordInBBox(bbox);
  }
  if (bbox && bbox.bbox) {
    return coordInBBox(bbox.bbox);
  }
  return [lon(), lat()];
}
function randomPoint(count, options) {
  if (options === void 0) {
    options = {};
  }
  if (count === void 0 || count === null) {
    count = 1;
  }
  var features = [];
  for (var i = 0; i < count; i++) {
    features.push(point(randomPosition(options.bbox)));
  }
  return featureCollection(features);
}
function randomPolygon(count, options) {
  if (options === void 0) {
    options = {};
  }
  if (count === void 0 || count === null) {
    count = 1;
  }
  if (!isNumber(options.num_vertices) || options.num_vertices === void 0) {
    options.num_vertices = 10;
  }
  if (
    !isNumber(options.max_radial_length) ||
    options.max_radial_length === void 0
  ) {
    options.max_radial_length = 10;
  }
  var features = [];
  var _loop_1 = function (i2) {
    var vertices = [];
    var circleOffsets = __spreadArrays(Array(options.num_vertices + 1)).map(
      Math.random,
    );
    circleOffsets.forEach(function (cur, index2, arr) {
      arr[index2] = index2 > 0 ? cur + arr[index2 - 1] : cur;
    });
    circleOffsets.forEach(function (cur) {
      cur = (cur * 2 * Math.PI) / circleOffsets[circleOffsets.length - 1];
      var radialScaler = Math.random();
      vertices.push([
        radialScaler * (options.max_radial_length || 10) * Math.sin(cur),
        radialScaler * (options.max_radial_length || 10) * Math.cos(cur),
      ]);
    });
    vertices[vertices.length - 1] = vertices[0];
    vertices = vertices.map(vertexToCoordinate(randomPosition(options.bbox)));
    features.push(polygon([vertices]));
  };
  for (var i = 0; i < count; i++) {
    _loop_1(i);
  }
  return featureCollection(features);
}
function randomLineString(count, options) {
  if (options === void 0) {
    options = {};
  }
  options = options || {};
  if (!isObject(options)) {
    throw new Error("options is invalid");
  }
  var bbox = options.bbox;
  var num_vertices = options.num_vertices;
  var max_length = options.max_length;
  var max_rotation = options.max_rotation;
  if (count === void 0 || count === null) {
    count = 1;
  }
  if (!isNumber(num_vertices) || num_vertices === void 0 || num_vertices < 2) {
    num_vertices = 10;
  }
  if (!isNumber(max_length) || max_length === void 0) {
    max_length = 1e-4;
  }
  if (!isNumber(max_rotation) || max_rotation === void 0) {
    max_rotation = Math.PI / 8;
  }
  var features = [];
  for (var i = 0; i < count; i++) {
    var startingPoint = randomPosition(bbox);
    var vertices = [startingPoint];
    for (var j = 0; j < num_vertices - 1; j++) {
      var priorAngle =
        j === 0
          ? Math.random() * 2 * Math.PI
          : Math.tan(
              (vertices[j][1] - vertices[j - 1][1]) /
                (vertices[j][0] - vertices[j - 1][0]),
            );
      var angle = priorAngle + (Math.random() - 0.5) * max_rotation * 2;
      var distance = Math.random() * max_length;
      vertices.push([
        vertices[j][0] + distance * Math.cos(angle),
        vertices[j][1] + distance * Math.sin(angle),
      ]);
    }
    features.push(lineString(vertices));
  }
  return featureCollection(features);
}
function vertexToCoordinate(hub) {
  return function (cur) {
    return [cur[0] + hub[0], cur[1] + hub[1]];
  };
}
function rnd() {
  return Math.random() - 0.5;
}
function lon() {
  return rnd() * 360;
}
function lat() {
  return rnd() * 180;
}
function coordInBBox(bbox) {
  return [
    Math.random() * (bbox[2] - bbox[0]) + bbox[0],
    Math.random() * (bbox[3] - bbox[1]) + bbox[1],
  ];
}

// node_modules/splaytree/dist/splay.esm.js
function __generator(thisArg, body) {
  var _ = {
      label: 0,
      sent: function () {
        if (t[0] & 1) throw t[1];
        return t[1];
      },
      trys: [],
      ops: [],
    },
    f,
    y2,
    t,
    g;
  return (
    (g = { next: verb(0), throw: verb(1), return: verb(2) }),
    typeof Symbol === "function" &&
      (g[Symbol.iterator] = function () {
        return this;
      }),
    g
  );
  function verb(n) {
    return function (v) {
      return step([n, v]);
    };
  }
  function step(op) {
    if (f) throw new TypeError("Generator is already executing.");
    while (_)
      try {
        if (
          ((f = 1),
          y2 &&
            (t =
              op[0] & 2
                ? y2["return"]
                : op[0]
                  ? y2["throw"] || ((t = y2["return"]) && t.call(y2), 0)
                  : y2.next) &&
            !(t = t.call(y2, op[1])).done)
        )
          return t;
        if (((y2 = 0), t)) op = [op[0] & 2, t.value];
        switch (op[0]) {
          case 0:
          case 1:
            t = op;
            break;
          case 4:
            _.label++;
            return { value: op[1], done: false };
          case 5:
            _.label++;
            y2 = op[1];
            op = [0];
            continue;
          case 7:
            op = _.ops.pop();
            _.trys.pop();
            continue;
          default:
            if (
              !((t = _.trys), (t = t.length > 0 && t[t.length - 1])) &&
              (op[0] === 6 || op[0] === 2)
            ) {
              _ = 0;
              continue;
            }
            if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) {
              _.label = op[1];
              break;
            }
            if (op[0] === 6 && _.label < t[1]) {
              _.label = t[1];
              t = op;
              break;
            }
            if (t && _.label < t[2]) {
              _.label = t[2];
              _.ops.push(op);
              break;
            }
            if (t[2]) _.ops.pop();
            _.trys.pop();
            continue;
        }
        op = body.call(thisArg, _);
      } catch (e) {
        op = [6, e];
        y2 = 0;
      } finally {
        f = t = 0;
      }
    if (op[0] & 5) throw op[1];
    return { value: op[0] ? op[1] : void 0, done: true };
  }
}
var Node =
  /** @class */
  (function () {
    function Node2(key, data) {
      this.next = null;
      this.key = key;
      this.data = data;
      this.left = null;
      this.right = null;
    }
    return Node2;
  })();
function DEFAULT_COMPARE(a, b) {
  return a > b ? 1 : a < b ? -1 : 0;
}
function splay(i, t, comparator) {
  var N = new Node(null, null);
  var l = N;
  var r = N;
  while (true) {
    var cmp3 = comparator(i, t.key);
    if (cmp3 < 0) {
      if (t.left === null) break;
      if (comparator(i, t.left.key) < 0) {
        var y2 = t.left;
        t.left = y2.right;
        y2.right = t;
        t = y2;
        if (t.left === null) break;
      }
      r.left = t;
      r = t;
      t = t.left;
    } else if (cmp3 > 0) {
      if (t.right === null) break;
      if (comparator(i, t.right.key) > 0) {
        var y2 = t.right;
        t.right = y2.left;
        y2.left = t;
        t = y2;
        if (t.right === null) break;
      }
      l.right = t;
      l = t;
      t = t.right;
    } else break;
  }
  l.right = t.left;
  r.left = t.right;
  t.left = N.right;
  t.right = N.left;
  return t;
}
function insert(i, data, t, comparator) {
  var node = new Node(i, data);
  if (t === null) {
    node.left = node.right = null;
    return node;
  }
  t = splay(i, t, comparator);
  var cmp3 = comparator(i, t.key);
  if (cmp3 < 0) {
    node.left = t.left;
    node.right = t;
    t.left = null;
  } else if (cmp3 >= 0) {
    node.right = t.right;
    node.left = t;
    t.right = null;
  }
  return node;
}
function split(key, v, comparator) {
  var left = null;
  var right = null;
  if (v) {
    v = splay(key, v, comparator);
    var cmp3 = comparator(v.key, key);
    if (cmp3 === 0) {
      left = v.left;
      right = v.right;
    } else if (cmp3 < 0) {
      right = v.right;
      v.right = null;
      left = v;
    } else {
      left = v.left;
      v.left = null;
      right = v;
    }
  }
  return { left, right };
}
function merge(left, right, comparator) {
  if (right === null) return left;
  if (left === null) return right;
  right = splay(left.key, right, comparator);
  right.left = left;
  return right;
}
function printRow(root, prefix, isTail, out, printNode) {
  if (root) {
    out("" + prefix + (isTail ? "└── " : "├── ") + printNode(root) + "\n");
    var indent = prefix + (isTail ? "    " : "│   ");
    if (root.left) printRow(root.left, indent, false, out, printNode);
    if (root.right) printRow(root.right, indent, true, out, printNode);
  }
}
var Tree =
  /** @class */
  (function () {
    function Tree2(comparator) {
      if (comparator === void 0) {
        comparator = DEFAULT_COMPARE;
      }
      this._root = null;
      this._size = 0;
      this._comparator = comparator;
    }
    Tree2.prototype.insert = function (key, data) {
      this._size++;
      return (this._root = insert(key, data, this._root, this._comparator));
    };
    Tree2.prototype.add = function (key, data) {
      var node = new Node(key, data);
      if (this._root === null) {
        node.left = node.right = null;
        this._size++;
        this._root = node;
      }
      var comparator = this._comparator;
      var t = splay(key, this._root, comparator);
      var cmp3 = comparator(key, t.key);
      if (cmp3 === 0) this._root = t;
      else {
        if (cmp3 < 0) {
          node.left = t.left;
          node.right = t;
          t.left = null;
        } else if (cmp3 > 0) {
          node.right = t.right;
          node.left = t;
          t.right = null;
        }
        this._size++;
        this._root = node;
      }
      return this._root;
    };
    Tree2.prototype.remove = function (key) {
      this._root = this._remove(key, this._root, this._comparator);
    };
    Tree2.prototype._remove = function (i, t, comparator) {
      var x2;
      if (t === null) return null;
      t = splay(i, t, comparator);
      var cmp3 = comparator(i, t.key);
      if (cmp3 === 0) {
        if (t.left === null) {
          x2 = t.right;
        } else {
          x2 = splay(i, t.left, comparator);
          x2.right = t.right;
        }
        this._size--;
        return x2;
      }
      return t;
    };
    Tree2.prototype.pop = function () {
      var node = this._root;
      if (node) {
        while (node.left) node = node.left;
        this._root = splay(node.key, this._root, this._comparator);
        this._root = this._remove(node.key, this._root, this._comparator);
        return { key: node.key, data: node.data };
      }
      return null;
    };
    Tree2.prototype.findStatic = function (key) {
      var current = this._root;
      var compare = this._comparator;
      while (current) {
        var cmp3 = compare(key, current.key);
        if (cmp3 === 0) return current;
        else if (cmp3 < 0) current = current.left;
        else current = current.right;
      }
      return null;
    };
    Tree2.prototype.find = function (key) {
      if (this._root) {
        this._root = splay(key, this._root, this._comparator);
        if (this._comparator(key, this._root.key) !== 0) return null;
      }
      return this._root;
    };
    Tree2.prototype.contains = function (key) {
      var current = this._root;
      var compare = this._comparator;
      while (current) {
        var cmp3 = compare(key, current.key);
        if (cmp3 === 0) return true;
        else if (cmp3 < 0) current = current.left;
        else current = current.right;
      }
      return false;
    };
    Tree2.prototype.forEach = function (visitor, ctx) {
      var current = this._root;
      var Q = [];
      var done = false;
      while (!done) {
        if (current !== null) {
          Q.push(current);
          current = current.left;
        } else {
          if (Q.length !== 0) {
            current = Q.pop();
            visitor.call(ctx, current);
            current = current.right;
          } else done = true;
        }
      }
      return this;
    };
    Tree2.prototype.range = function (low, high, fn, ctx) {
      var Q = [];
      var compare = this._comparator;
      var node = this._root;
      var cmp3;
      while (Q.length !== 0 || node) {
        if (node) {
          Q.push(node);
          node = node.left;
        } else {
          node = Q.pop();
          cmp3 = compare(node.key, high);
          if (cmp3 > 0) {
            break;
          } else if (compare(node.key, low) >= 0) {
            if (fn.call(ctx, node)) return this;
          }
          node = node.right;
        }
      }
      return this;
    };
    Tree2.prototype.keys = function () {
      var keys = [];
      this.forEach(function (_a) {
        var key = _a.key;
        return keys.push(key);
      });
      return keys;
    };
    Tree2.prototype.values = function () {
      var values = [];
      this.forEach(function (_a) {
        var data = _a.data;
        return values.push(data);
      });
      return values;
    };
    Tree2.prototype.min = function () {
      if (this._root) return this.minNode(this._root).key;
      return null;
    };
    Tree2.prototype.max = function () {
      if (this._root) return this.maxNode(this._root).key;
      return null;
    };
    Tree2.prototype.minNode = function (t) {
      if (t === void 0) {
        t = this._root;
      }
      if (t) while (t.left) t = t.left;
      return t;
    };
    Tree2.prototype.maxNode = function (t) {
      if (t === void 0) {
        t = this._root;
      }
      if (t) while (t.right) t = t.right;
      return t;
    };
    Tree2.prototype.at = function (index2) {
      var current = this._root;
      var done = false;
      var i = 0;
      var Q = [];
      while (!done) {
        if (current) {
          Q.push(current);
          current = current.left;
        } else {
          if (Q.length > 0) {
            current = Q.pop();
            if (i === index2) return current;
            i++;
            current = current.right;
          } else done = true;
        }
      }
      return null;
    };
    Tree2.prototype.next = function (d) {
      var root = this._root;
      var successor = null;
      if (d.right) {
        successor = d.right;
        while (successor.left) successor = successor.left;
        return successor;
      }
      var comparator = this._comparator;
      while (root) {
        var cmp3 = comparator(d.key, root.key);
        if (cmp3 === 0) break;
        else if (cmp3 < 0) {
          successor = root;
          root = root.left;
        } else root = root.right;
      }
      return successor;
    };
    Tree2.prototype.prev = function (d) {
      var root = this._root;
      var predecessor = null;
      if (d.left !== null) {
        predecessor = d.left;
        while (predecessor.right) predecessor = predecessor.right;
        return predecessor;
      }
      var comparator = this._comparator;
      while (root) {
        var cmp3 = comparator(d.key, root.key);
        if (cmp3 === 0) break;
        else if (cmp3 < 0) root = root.left;
        else {
          predecessor = root;
          root = root.right;
        }
      }
      return predecessor;
    };
    Tree2.prototype.clear = function () {
      this._root = null;
      this._size = 0;
      return this;
    };
    Tree2.prototype.toList = function () {
      return toList(this._root);
    };
    Tree2.prototype.load = function (keys, values, presort) {
      if (values === void 0) {
        values = [];
      }
      if (presort === void 0) {
        presort = false;
      }
      var size = keys.length;
      var comparator = this._comparator;
      if (presort) sort(keys, values, 0, size - 1, comparator);
      if (this._root === null) {
        this._root = loadRecursive(keys, values, 0, size);
        this._size = size;
      } else {
        var mergedList = mergeLists(
          this.toList(),
          createList(keys, values),
          comparator,
        );
        size = this._size + size;
        this._root = sortedListToBST({ head: mergedList }, 0, size);
      }
      return this;
    };
    Tree2.prototype.isEmpty = function () {
      return this._root === null;
    };
    Object.defineProperty(Tree2.prototype, "size", {
      get: function () {
        return this._size;
      },
      enumerable: true,
      configurable: true,
    });
    Object.defineProperty(Tree2.prototype, "root", {
      get: function () {
        return this._root;
      },
      enumerable: true,
      configurable: true,
    });
    Tree2.prototype.toString = function (printNode) {
      if (printNode === void 0) {
        printNode = function (n) {
          return String(n.key);
        };
      }
      var out = [];
      printRow(
        this._root,
        "",
        true,
        function (v) {
          return out.push(v);
        },
        printNode,
      );
      return out.join("");
    };
    Tree2.prototype.update = function (key, newKey, newData) {
      var comparator = this._comparator;
      var _a = split(key, this._root, comparator),
        left = _a.left,
        right = _a.right;
      if (comparator(key, newKey) < 0) {
        right = insert(newKey, newData, right, comparator);
      } else {
        left = insert(newKey, newData, left, comparator);
      }
      this._root = merge(left, right, comparator);
    };
    Tree2.prototype.split = function (key) {
      return split(key, this._root, this._comparator);
    };
    Tree2.prototype[Symbol.iterator] = function () {
      var current, Q, done;
      return __generator(this, function (_a) {
        switch (_a.label) {
          case 0:
            current = this._root;
            Q = [];
            done = false;
            _a.label = 1;
          case 1:
            if (!!done) return [3, 6];
            if (!(current !== null)) return [3, 2];
            Q.push(current);
            current = current.left;
            return [3, 5];
          case 2:
            if (!(Q.length !== 0)) return [3, 4];
            current = Q.pop();
            return [4, current];
          case 3:
            _a.sent();
            current = current.right;
            return [3, 5];
          case 4:
            done = true;
            _a.label = 5;
          case 5:
            return [3, 1];
          case 6:
            return [
              2,
              /*return*/
            ];
        }
      });
    };
    return Tree2;
  })();
function loadRecursive(keys, values, start, end) {
  var size = end - start;
  if (size > 0) {
    var middle = start + Math.floor(size / 2);
    var key = keys[middle];
    var data = values[middle];
    var node = new Node(key, data);
    node.left = loadRecursive(keys, values, start, middle);
    node.right = loadRecursive(keys, values, middle + 1, end);
    return node;
  }
  return null;
}
function createList(keys, values) {
  var head = new Node(null, null);
  var p = head;
  for (var i = 0; i < keys.length; i++) {
    p = p.next = new Node(keys[i], values[i]);
  }
  p.next = null;
  return head.next;
}
function toList(root) {
  var current = root;
  var Q = [];
  var done = false;
  var head = new Node(null, null);
  var p = head;
  while (!done) {
    if (current) {
      Q.push(current);
      current = current.left;
    } else {
      if (Q.length > 0) {
        current = p = p.next = Q.pop();
        current = current.right;
      } else done = true;
    }
  }
  p.next = null;
  return head.next;
}
function sortedListToBST(list, start, end) {
  var size = end - start;
  if (size > 0) {
    var middle = start + Math.floor(size / 2);
    var left = sortedListToBST(list, start, middle);
    var root = list.head;
    root.left = left;
    list.head = list.head.next;
    root.right = sortedListToBST(list, middle + 1, end);
    return root;
  }
  return null;
}
function mergeLists(l1, l2, compare) {
  var head = new Node(null, null);
  var p = head;
  var p1 = l1;
  var p2 = l2;
  while (p1 !== null && p2 !== null) {
    if (compare(p1.key, p2.key) < 0) {
      p.next = p1;
      p1 = p1.next;
    } else {
      p.next = p2;
      p2 = p2.next;
    }
    p = p.next;
  }
  if (p1 !== null) {
    p.next = p1;
  } else if (p2 !== null) {
    p.next = p2;
  }
  return head.next;
}
function sort(keys, values, left, right, compare) {
  if (left >= right) return;
  var pivot = keys[(left + right) >> 1];
  var i = left - 1;
  var j = right + 1;
  while (true) {
    do i++;
    while (compare(keys[i], pivot) < 0);
    do j--;
    while (compare(keys[j], pivot) > 0);
    if (i >= j) break;
    var tmp = keys[i];
    keys[i] = keys[j];
    keys[j] = tmp;
    tmp = values[i];
    values[i] = values[j];
    values[j] = tmp;
  }
  sort(keys, values, left, j, compare);
  sort(keys, values, j + 1, right, compare);
}
var splay_esm_default = Tree;

// node_modules/polygon-clipping/dist/polygon-clipping.esm.js
function _classCallCheck(instance, Constructor) {
  if (!(instance instanceof Constructor)) {
    throw new TypeError("Cannot call a class as a function");
  }
}
function _defineProperties(target, props) {
  for (var i = 0; i < props.length; i++) {
    var descriptor = props[i];
    descriptor.enumerable = descriptor.enumerable || false;
    descriptor.configurable = true;
    if ("value" in descriptor) descriptor.writable = true;
    Object.defineProperty(target, descriptor.key, descriptor);
  }
}
function _createClass(Constructor, protoProps, staticProps) {
  if (protoProps) _defineProperties(Constructor.prototype, protoProps);
  if (staticProps) _defineProperties(Constructor, staticProps);
  return Constructor;
}
var isInBbox = function isInBbox2(bbox, point2) {
  return (
    bbox.ll.x <= point2.x &&
    point2.x <= bbox.ur.x &&
    bbox.ll.y <= point2.y &&
    point2.y <= bbox.ur.y
  );
};
var getBboxOverlap = function getBboxOverlap2(b1, b2) {
  if (
    b2.ur.x < b1.ll.x ||
    b1.ur.x < b2.ll.x ||
    b2.ur.y < b1.ll.y ||
    b1.ur.y < b2.ll.y
  )
    return null;
  var lowerX = b1.ll.x < b2.ll.x ? b2.ll.x : b1.ll.x;
  var upperX = b1.ur.x < b2.ur.x ? b1.ur.x : b2.ur.x;
  var lowerY = b1.ll.y < b2.ll.y ? b2.ll.y : b1.ll.y;
  var upperY = b1.ur.y < b2.ur.y ? b1.ur.y : b2.ur.y;
  return {
    ll: {
      x: lowerX,
      y: lowerY,
    },
    ur: {
      x: upperX,
      y: upperY,
    },
  };
};
var epsilon3 = Number.EPSILON;
if (epsilon3 === void 0) epsilon3 = Math.pow(2, -52);
var EPSILON_SQ = epsilon3 * epsilon3;
var cmp = function cmp2(a, b) {
  if (-epsilon3 < a && a < epsilon3) {
    if (-epsilon3 < b && b < epsilon3) {
      return 0;
    }
  }
  var ab = a - b;
  if (ab * ab < EPSILON_SQ * a * b) {
    return 0;
  }
  return a < b ? -1 : 1;
};
var PtRounder = (function () {
  function PtRounder2() {
    _classCallCheck(this, PtRounder2);
    this.reset();
  }
  _createClass(PtRounder2, [
    {
      key: "reset",
      value: function reset() {
        this.xRounder = new CoordRounder();
        this.yRounder = new CoordRounder();
      },
    },
    {
      key: "round",
      value: function round2(x2, y2) {
        return {
          x: this.xRounder.round(x2),
          y: this.yRounder.round(y2),
        };
      },
    },
  ]);
  return PtRounder2;
})();
var CoordRounder = (function () {
  function CoordRounder2() {
    _classCallCheck(this, CoordRounder2);
    this.tree = new splay_esm_default();
    this.round(0);
  }
  _createClass(CoordRounder2, [
    {
      key: "round",
      value: function round2(coord) {
        var node = this.tree.add(coord);
        var prevNode = this.tree.prev(node);
        if (prevNode !== null && cmp(node.key, prevNode.key) === 0) {
          this.tree.remove(coord);
          return prevNode.key;
        }
        var nextNode = this.tree.next(node);
        if (nextNode !== null && cmp(node.key, nextNode.key) === 0) {
          this.tree.remove(coord);
          return nextNode.key;
        }
        return coord;
      },
    },
  ]);
  return CoordRounder2;
})();
var rounder = new PtRounder();
var crossProduct = function crossProduct2(a, b) {
  return a.x * b.y - a.y * b.x;
};
var dotProduct = function dotProduct2(a, b) {
  return a.x * b.x + a.y * b.y;
};
var compareVectorAngles = function compareVectorAngles2(
  basePt,
  endPt1,
  endPt2,
) {
  var v1 = {
    x: endPt1.x - basePt.x,
    y: endPt1.y - basePt.y,
  };
  var v2 = {
    x: endPt2.x - basePt.x,
    y: endPt2.y - basePt.y,
  };
  var kross = crossProduct(v1, v2);
  return cmp(kross, 0);
};
var length = function length2(v) {
  return Math.sqrt(dotProduct(v, v));
};
var sineOfAngle = function sineOfAngle2(pShared, pBase, pAngle) {
  var vBase = {
    x: pBase.x - pShared.x,
    y: pBase.y - pShared.y,
  };
  var vAngle = {
    x: pAngle.x - pShared.x,
    y: pAngle.y - pShared.y,
  };
  return crossProduct(vAngle, vBase) / length(vAngle) / length(vBase);
};
var cosineOfAngle = function cosineOfAngle2(pShared, pBase, pAngle) {
  var vBase = {
    x: pBase.x - pShared.x,
    y: pBase.y - pShared.y,
  };
  var vAngle = {
    x: pAngle.x - pShared.x,
    y: pAngle.y - pShared.y,
  };
  return dotProduct(vAngle, vBase) / length(vAngle) / length(vBase);
};
var horizontalIntersection = function horizontalIntersection2(pt, v, y2) {
  if (v.y === 0) return null;
  return {
    x: pt.x + (v.x / v.y) * (y2 - pt.y),
    y: y2,
  };
};
var verticalIntersection = function verticalIntersection2(pt, v, x2) {
  if (v.x === 0) return null;
  return {
    x: x2,
    y: pt.y + (v.y / v.x) * (x2 - pt.x),
  };
};
var intersection = function intersection2(pt1, v1, pt2, v2) {
  if (v1.x === 0) return verticalIntersection(pt2, v2, pt1.x);
  if (v2.x === 0) return verticalIntersection(pt1, v1, pt2.x);
  if (v1.y === 0) return horizontalIntersection(pt2, v2, pt1.y);
  if (v2.y === 0) return horizontalIntersection(pt1, v1, pt2.y);
  var kross = crossProduct(v1, v2);
  if (kross == 0) return null;
  var ve = {
    x: pt2.x - pt1.x,
    y: pt2.y - pt1.y,
  };
  var d1 = crossProduct(ve, v1) / kross;
  var d2 = crossProduct(ve, v2) / kross;
  var x1 = pt1.x + d2 * v1.x,
    x2 = pt2.x + d1 * v2.x;
  var y1 = pt1.y + d2 * v1.y,
    y2 = pt2.y + d1 * v2.y;
  var x3 = (x1 + x2) / 2;
  var y3 = (y1 + y2) / 2;
  return {
    x: x3,
    y: y3,
  };
};
var SweepEvent = (function () {
  _createClass(SweepEvent2, null, [
    {
      key: "compare",
      // for ordering sweep events in the sweep event queue
      value: function compare(a, b) {
        var ptCmp = SweepEvent2.comparePoints(a.point, b.point);
        if (ptCmp !== 0) return ptCmp;
        if (a.point !== b.point) a.link(b);
        if (a.isLeft !== b.isLeft) return a.isLeft ? 1 : -1;
        return Segment.compare(a.segment, b.segment);
      },
      // for ordering points in sweep line order
    },
    {
      key: "comparePoints",
      value: function comparePoints(aPt, bPt) {
        if (aPt.x < bPt.x) return -1;
        if (aPt.x > bPt.x) return 1;
        if (aPt.y < bPt.y) return -1;
        if (aPt.y > bPt.y) return 1;
        return 0;
      },
      // Warning: 'point' input will be modified and re-used (for performance)
    },
  ]);
  function SweepEvent2(point2, isLeft) {
    _classCallCheck(this, SweepEvent2);
    if (point2.events === void 0) point2.events = [this];
    else point2.events.push(this);
    this.point = point2;
    this.isLeft = isLeft;
  }
  _createClass(SweepEvent2, [
    {
      key: "link",
      value: function link(other) {
        if (other.point === this.point) {
          throw new Error("Tried to link already linked events");
        }
        var otherEvents = other.point.events;
        for (var i = 0, iMax = otherEvents.length; i < iMax; i++) {
          var evt = otherEvents[i];
          this.point.events.push(evt);
          evt.point = this.point;
        }
        this.checkForConsuming();
      },
      /* Do a pass over our linked events and check to see if any pair
       * of segments match, and should be consumed. */
    },
    {
      key: "checkForConsuming",
      value: function checkForConsuming() {
        var numEvents = this.point.events.length;
        for (var i = 0; i < numEvents; i++) {
          var evt1 = this.point.events[i];
          if (evt1.segment.consumedBy !== void 0) continue;
          for (var j = i + 1; j < numEvents; j++) {
            var evt2 = this.point.events[j];
            if (evt2.consumedBy !== void 0) continue;
            if (evt1.otherSE.point.events !== evt2.otherSE.point.events)
              continue;
            evt1.segment.consume(evt2.segment);
          }
        }
      },
    },
    {
      key: "getAvailableLinkedEvents",
      value: function getAvailableLinkedEvents() {
        var events = [];
        for (var i = 0, iMax = this.point.events.length; i < iMax; i++) {
          var evt = this.point.events[i];
          if (
            evt !== this &&
            !evt.segment.ringOut &&
            evt.segment.isInResult()
          ) {
            events.push(evt);
          }
        }
        return events;
      },
      /**
       * Returns a comparator function for sorting linked events that will
       * favor the event that will give us the smallest left-side angle.
       * All ring construction starts as low as possible heading to the right,
       * so by always turning left as sharp as possible we'll get polygons
       * without uncessary loops & holes.
       *
       * The comparator function has a compute cache such that it avoids
       * re-computing already-computed values.
       */
    },
    {
      key: "getLeftmostComparator",
      value: function getLeftmostComparator(baseEvent) {
        var _this = this;
        var cache = /* @__PURE__ */ new Map();
        var fillCache = function fillCache2(linkedEvent) {
          var nextEvent = linkedEvent.otherSE;
          cache.set(linkedEvent, {
            sine: sineOfAngle(_this.point, baseEvent.point, nextEvent.point),
            cosine: cosineOfAngle(
              _this.point,
              baseEvent.point,
              nextEvent.point,
            ),
          });
        };
        return function (a, b) {
          if (!cache.has(a)) fillCache(a);
          if (!cache.has(b)) fillCache(b);
          var _cache$get = cache.get(a),
            asine = _cache$get.sine,
            acosine = _cache$get.cosine;
          var _cache$get2 = cache.get(b),
            bsine = _cache$get2.sine,
            bcosine = _cache$get2.cosine;
          if (asine >= 0 && bsine >= 0) {
            if (acosine < bcosine) return 1;
            if (acosine > bcosine) return -1;
            return 0;
          }
          if (asine < 0 && bsine < 0) {
            if (acosine < bcosine) return -1;
            if (acosine > bcosine) return 1;
            return 0;
          }
          if (bsine < asine) return -1;
          if (bsine > asine) return 1;
          return 0;
        };
      },
    },
  ]);
  return SweepEvent2;
})();
var segmentId = 0;
var Segment = (function () {
  _createClass(Segment2, null, [
    {
      key: "compare",
      /* This compare() function is for ordering segments in the sweep
       * line tree, and does so according to the following criteria:
       *
       * Consider the vertical line that lies an infinestimal step to the
       * right of the right-more of the two left endpoints of the input
       * segments. Imagine slowly moving a point up from negative infinity
       * in the increasing y direction. Which of the two segments will that
       * point intersect first? That segment comes 'before' the other one.
       *
       * If neither segment would be intersected by such a line, (if one
       * or more of the segments are vertical) then the line to be considered
       * is directly on the right-more of the two left inputs.
       */
      value: function compare(a, b) {
        var alx = a.leftSE.point.x;
        var blx = b.leftSE.point.x;
        var arx = a.rightSE.point.x;
        var brx = b.rightSE.point.x;
        if (brx < alx) return 1;
        if (arx < blx) return -1;
        var aly = a.leftSE.point.y;
        var bly = b.leftSE.point.y;
        var ary = a.rightSE.point.y;
        var bry = b.rightSE.point.y;
        if (alx < blx) {
          if (bly < aly && bly < ary) return 1;
          if (bly > aly && bly > ary) return -1;
          var aCmpBLeft = a.comparePoint(b.leftSE.point);
          if (aCmpBLeft < 0) return 1;
          if (aCmpBLeft > 0) return -1;
          var bCmpARight = b.comparePoint(a.rightSE.point);
          if (bCmpARight !== 0) return bCmpARight;
          return -1;
        }
        if (alx > blx) {
          if (aly < bly && aly < bry) return -1;
          if (aly > bly && aly > bry) return 1;
          var bCmpALeft = b.comparePoint(a.leftSE.point);
          if (bCmpALeft !== 0) return bCmpALeft;
          var aCmpBRight = a.comparePoint(b.rightSE.point);
          if (aCmpBRight < 0) return 1;
          if (aCmpBRight > 0) return -1;
          return 1;
        }
        if (aly < bly) return -1;
        if (aly > bly) return 1;
        if (arx < brx) {
          var _bCmpARight = b.comparePoint(a.rightSE.point);
          if (_bCmpARight !== 0) return _bCmpARight;
        }
        if (arx > brx) {
          var _aCmpBRight = a.comparePoint(b.rightSE.point);
          if (_aCmpBRight < 0) return 1;
          if (_aCmpBRight > 0) return -1;
        }
        if (arx !== brx) {
          var ay = ary - aly;
          var ax = arx - alx;
          var by = bry - bly;
          var bx = brx - blx;
          if (ay > ax && by < bx) return 1;
          if (ay < ax && by > bx) return -1;
        }
        if (arx > brx) return 1;
        if (arx < brx) return -1;
        if (ary < bry) return -1;
        if (ary > bry) return 1;
        if (a.id < b.id) return -1;
        if (a.id > b.id) return 1;
        return 0;
      },
      /* Warning: a reference to ringWindings input will be stored,
       *  and possibly will be later modified */
    },
  ]);
  function Segment2(leftSE, rightSE, rings, windings) {
    _classCallCheck(this, Segment2);
    this.id = ++segmentId;
    this.leftSE = leftSE;
    leftSE.segment = this;
    leftSE.otherSE = rightSE;
    this.rightSE = rightSE;
    rightSE.segment = this;
    rightSE.otherSE = leftSE;
    this.rings = rings;
    this.windings = windings;
  }
  _createClass(
    Segment2,
    [
      {
        key: "replaceRightSE",
        /* When a segment is split, the rightSE is replaced with a new sweep event */
        value: function replaceRightSE(newRightSE) {
          this.rightSE = newRightSE;
          this.rightSE.segment = this;
          this.rightSE.otherSE = this.leftSE;
          this.leftSE.otherSE = this.rightSE;
        },
      },
      {
        key: "bbox",
        value: function bbox() {
          var y1 = this.leftSE.point.y;
          var y2 = this.rightSE.point.y;
          return {
            ll: {
              x: this.leftSE.point.x,
              y: y1 < y2 ? y1 : y2,
            },
            ur: {
              x: this.rightSE.point.x,
              y: y1 > y2 ? y1 : y2,
            },
          };
        },
        /* A vector from the left point to the right */
      },
      {
        key: "vector",
        value: function vector() {
          return {
            x: this.rightSE.point.x - this.leftSE.point.x,
            y: this.rightSE.point.y - this.leftSE.point.y,
          };
        },
      },
      {
        key: "isAnEndpoint",
        value: function isAnEndpoint(pt) {
          return (
            (pt.x === this.leftSE.point.x && pt.y === this.leftSE.point.y) ||
            (pt.x === this.rightSE.point.x && pt.y === this.rightSE.point.y)
          );
        },
        /* Compare this segment with a point.
         *
         * A point P is considered to be colinear to a segment if there
         * exists a distance D such that if we travel along the segment
         * from one * endpoint towards the other a distance D, we find
         * ourselves at point P.
         *
         * Return value indicates:
         *
         *   1: point lies above the segment (to the left of vertical)
         *   0: point is colinear to segment
         *  -1: point lies below the segment (to the right of vertical)
         */
      },
      {
        key: "comparePoint",
        value: function comparePoint(point2) {
          if (this.isAnEndpoint(point2)) return 0;
          var lPt = this.leftSE.point;
          var rPt = this.rightSE.point;
          var v = this.vector();
          if (lPt.x === rPt.x) {
            if (point2.x === lPt.x) return 0;
            return point2.x < lPt.x ? 1 : -1;
          }
          var yDist = (point2.y - lPt.y) / v.y;
          var xFromYDist = lPt.x + yDist * v.x;
          if (point2.x === xFromYDist) return 0;
          var xDist = (point2.x - lPt.x) / v.x;
          var yFromXDist = lPt.y + xDist * v.y;
          if (point2.y === yFromXDist) return 0;
          return point2.y < yFromXDist ? -1 : 1;
        },
        /**
         * Given another segment, returns the first non-trivial intersection
         * between the two segments (in terms of sweep line ordering), if it exists.
         *
         * A 'non-trivial' intersection is one that will cause one or both of the
         * segments to be split(). As such, 'trivial' vs. 'non-trivial' intersection:
         *
         *   * endpoint of segA with endpoint of segB --> trivial
         *   * endpoint of segA with point along segB --> non-trivial
         *   * endpoint of segB with point along segA --> non-trivial
         *   * point along segA with point along segB --> non-trivial
         *
         * If no non-trivial intersection exists, return null
         * Else, return null.
         */
      },
      {
        key: "getIntersection",
        value: function getIntersection(other) {
          var tBbox = this.bbox();
          var oBbox = other.bbox();
          var bboxOverlap = getBboxOverlap(tBbox, oBbox);
          if (bboxOverlap === null) return null;
          var tlp = this.leftSE.point;
          var trp = this.rightSE.point;
          var olp = other.leftSE.point;
          var orp = other.rightSE.point;
          var touchesOtherLSE =
            isInBbox(tBbox, olp) && this.comparePoint(olp) === 0;
          var touchesThisLSE =
            isInBbox(oBbox, tlp) && other.comparePoint(tlp) === 0;
          var touchesOtherRSE =
            isInBbox(tBbox, orp) && this.comparePoint(orp) === 0;
          var touchesThisRSE =
            isInBbox(oBbox, trp) && other.comparePoint(trp) === 0;
          if (touchesThisLSE && touchesOtherLSE) {
            if (touchesThisRSE && !touchesOtherRSE) return trp;
            if (!touchesThisRSE && touchesOtherRSE) return orp;
            return null;
          }
          if (touchesThisLSE) {
            if (touchesOtherRSE) {
              if (tlp.x === orp.x && tlp.y === orp.y) return null;
            }
            return tlp;
          }
          if (touchesOtherLSE) {
            if (touchesThisRSE) {
              if (trp.x === olp.x && trp.y === olp.y) return null;
            }
            return olp;
          }
          if (touchesThisRSE && touchesOtherRSE) return null;
          if (touchesThisRSE) return trp;
          if (touchesOtherRSE) return orp;
          var pt = intersection(tlp, this.vector(), olp, other.vector());
          if (pt === null) return null;
          if (!isInBbox(bboxOverlap, pt)) return null;
          return rounder.round(pt.x, pt.y);
        },
        /**
         * Split the given segment into multiple segments on the given points.
         *  * Each existing segment will retain its leftSE and a new rightSE will be
         *    generated for it.
         *  * A new segment will be generated which will adopt the original segment's
         *    rightSE, and a new leftSE will be generated for it.
         *  * If there are more than two points given to split on, new segments
         *    in the middle will be generated with new leftSE and rightSE's.
         *  * An array of the newly generated SweepEvents will be returned.
         *
         * Warning: input array of points is modified
         */
      },
      {
        key: "split",
        value: function split2(point2) {
          var newEvents = [];
          var alreadyLinked = point2.events !== void 0;
          var newLeftSE = new SweepEvent(point2, true);
          var newRightSE = new SweepEvent(point2, false);
          var oldRightSE = this.rightSE;
          this.replaceRightSE(newRightSE);
          newEvents.push(newRightSE);
          newEvents.push(newLeftSE);
          var newSeg = new Segment2(
            newLeftSE,
            oldRightSE,
            this.rings.slice(),
            this.windings.slice(),
          );
          if (
            SweepEvent.comparePoints(
              newSeg.leftSE.point,
              newSeg.rightSE.point,
            ) > 0
          ) {
            newSeg.swapEvents();
          }
          if (
            SweepEvent.comparePoints(this.leftSE.point, this.rightSE.point) > 0
          ) {
            this.swapEvents();
          }
          if (alreadyLinked) {
            newLeftSE.checkForConsuming();
            newRightSE.checkForConsuming();
          }
          return newEvents;
        },
        /* Swap which event is left and right */
      },
      {
        key: "swapEvents",
        value: function swapEvents() {
          var tmpEvt = this.rightSE;
          this.rightSE = this.leftSE;
          this.leftSE = tmpEvt;
          this.leftSE.isLeft = true;
          this.rightSE.isLeft = false;
          for (var i = 0, iMax = this.windings.length; i < iMax; i++) {
            this.windings[i] *= -1;
          }
        },
        /* Consume another segment. We take their rings under our wing
         * and mark them as consumed. Use for perfectly overlapping segments */
      },
      {
        key: "consume",
        value: function consume(other) {
          var consumer = this;
          var consumee = other;
          while (consumer.consumedBy) {
            consumer = consumer.consumedBy;
          }
          while (consumee.consumedBy) {
            consumee = consumee.consumedBy;
          }
          var cmp3 = Segment2.compare(consumer, consumee);
          if (cmp3 === 0) return;
          if (cmp3 > 0) {
            var tmp = consumer;
            consumer = consumee;
            consumee = tmp;
          }
          if (consumer.prev === consumee) {
            var _tmp = consumer;
            consumer = consumee;
            consumee = _tmp;
          }
          for (var i = 0, iMax = consumee.rings.length; i < iMax; i++) {
            var ring = consumee.rings[i];
            var winding = consumee.windings[i];
            var index2 = consumer.rings.indexOf(ring);
            if (index2 === -1) {
              consumer.rings.push(ring);
              consumer.windings.push(winding);
            } else consumer.windings[index2] += winding;
          }
          consumee.rings = null;
          consumee.windings = null;
          consumee.consumedBy = consumer;
          consumee.leftSE.consumedBy = consumer.leftSE;
          consumee.rightSE.consumedBy = consumer.rightSE;
        },
        /* The first segment previous segment chain that is in the result */
      },
      {
        key: "prevInResult",
        value: function prevInResult() {
          if (this._prevInResult !== void 0) return this._prevInResult;
          if (!this.prev) this._prevInResult = null;
          else if (this.prev.isInResult()) this._prevInResult = this.prev;
          else this._prevInResult = this.prev.prevInResult();
          return this._prevInResult;
        },
      },
      {
        key: "beforeState",
        value: function beforeState() {
          if (this._beforeState !== void 0) return this._beforeState;
          if (!this.prev)
            this._beforeState = {
              rings: [],
              windings: [],
              multiPolys: [],
            };
          else {
            var seg = this.prev.consumedBy || this.prev;
            this._beforeState = seg.afterState();
          }
          return this._beforeState;
        },
      },
      {
        key: "afterState",
        value: function afterState() {
          if (this._afterState !== void 0) return this._afterState;
          var beforeState = this.beforeState();
          this._afterState = {
            rings: beforeState.rings.slice(0),
            windings: beforeState.windings.slice(0),
            multiPolys: [],
          };
          var ringsAfter = this._afterState.rings;
          var windingsAfter = this._afterState.windings;
          var mpsAfter = this._afterState.multiPolys;
          for (var i = 0, iMax = this.rings.length; i < iMax; i++) {
            var ring = this.rings[i];
            var winding = this.windings[i];
            var index2 = ringsAfter.indexOf(ring);
            if (index2 === -1) {
              ringsAfter.push(ring);
              windingsAfter.push(winding);
            } else windingsAfter[index2] += winding;
          }
          var polysAfter = [];
          var polysExclude = [];
          for (var _i = 0, _iMax = ringsAfter.length; _i < _iMax; _i++) {
            if (windingsAfter[_i] === 0) continue;
            var _ring = ringsAfter[_i];
            var poly = _ring.poly;
            if (polysExclude.indexOf(poly) !== -1) continue;
            if (_ring.isExterior) polysAfter.push(poly);
            else {
              if (polysExclude.indexOf(poly) === -1) polysExclude.push(poly);
              var _index = polysAfter.indexOf(_ring.poly);
              if (_index !== -1) polysAfter.splice(_index, 1);
            }
          }
          for (var _i2 = 0, _iMax2 = polysAfter.length; _i2 < _iMax2; _i2++) {
            var mp = polysAfter[_i2].multiPoly;
            if (mpsAfter.indexOf(mp) === -1) mpsAfter.push(mp);
          }
          return this._afterState;
        },
        /* Is this segment part of the final result? */
      },
      {
        key: "isInResult",
        value: function isInResult() {
          if (this.consumedBy) return false;
          if (this._isInResult !== void 0) return this._isInResult;
          var mpsBefore = this.beforeState().multiPolys;
          var mpsAfter = this.afterState().multiPolys;
          switch (operation.type) {
            case "union": {
              var noBefores = mpsBefore.length === 0;
              var noAfters = mpsAfter.length === 0;
              this._isInResult = noBefores !== noAfters;
              break;
            }
            case "intersection": {
              var least;
              var most;
              if (mpsBefore.length < mpsAfter.length) {
                least = mpsBefore.length;
                most = mpsAfter.length;
              } else {
                least = mpsAfter.length;
                most = mpsBefore.length;
              }
              this._isInResult =
                most === operation.numMultiPolys && least < most;
              break;
            }
            case "xor": {
              var diff = Math.abs(mpsBefore.length - mpsAfter.length);
              this._isInResult = diff % 2 === 1;
              break;
            }
            case "difference": {
              var isJustSubject = function isJustSubject2(mps) {
                return mps.length === 1 && mps[0].isSubject;
              };
              this._isInResult =
                isJustSubject(mpsBefore) !== isJustSubject(mpsAfter);
              break;
            }
            default:
              throw new Error(
                "Unrecognized operation type found ".concat(operation.type),
              );
          }
          return this._isInResult;
        },
      },
    ],
    [
      {
        key: "fromRing",
        value: function fromRing(pt1, pt2, ring) {
          var leftPt, rightPt, winding;
          var cmpPts = SweepEvent.comparePoints(pt1, pt2);
          if (cmpPts < 0) {
            leftPt = pt1;
            rightPt = pt2;
            winding = 1;
          } else if (cmpPts > 0) {
            leftPt = pt2;
            rightPt = pt1;
            winding = -1;
          } else
            throw new Error(
              "Tried to create degenerate segment at ["
                .concat(pt1.x, ", ")
                .concat(pt1.y, "]"),
            );
          var leftSE = new SweepEvent(leftPt, true);
          var rightSE = new SweepEvent(rightPt, false);
          return new Segment2(leftSE, rightSE, [ring], [winding]);
        },
      },
    ],
  );
  return Segment2;
})();
var RingIn = (function () {
  function RingIn2(geomRing, poly, isExterior) {
    _classCallCheck(this, RingIn2);
    if (!Array.isArray(geomRing) || geomRing.length === 0) {
      throw new Error("Input geometry is not a valid Polygon or MultiPolygon");
    }
    this.poly = poly;
    this.isExterior = isExterior;
    this.segments = [];
    if (
      typeof geomRing[0][0] !== "number" ||
      typeof geomRing[0][1] !== "number"
    ) {
      throw new Error("Input geometry is not a valid Polygon or MultiPolygon");
    }
    var firstPoint = rounder.round(geomRing[0][0], geomRing[0][1]);
    this.bbox = {
      ll: {
        x: firstPoint.x,
        y: firstPoint.y,
      },
      ur: {
        x: firstPoint.x,
        y: firstPoint.y,
      },
    };
    var prevPoint = firstPoint;
    for (var i = 1, iMax = geomRing.length; i < iMax; i++) {
      if (
        typeof geomRing[i][0] !== "number" ||
        typeof geomRing[i][1] !== "number"
      ) {
        throw new Error(
          "Input geometry is not a valid Polygon or MultiPolygon",
        );
      }
      var point2 = rounder.round(geomRing[i][0], geomRing[i][1]);
      if (point2.x === prevPoint.x && point2.y === prevPoint.y) continue;
      this.segments.push(Segment.fromRing(prevPoint, point2, this));
      if (point2.x < this.bbox.ll.x) this.bbox.ll.x = point2.x;
      if (point2.y < this.bbox.ll.y) this.bbox.ll.y = point2.y;
      if (point2.x > this.bbox.ur.x) this.bbox.ur.x = point2.x;
      if (point2.y > this.bbox.ur.y) this.bbox.ur.y = point2.y;
      prevPoint = point2;
    }
    if (firstPoint.x !== prevPoint.x || firstPoint.y !== prevPoint.y) {
      this.segments.push(Segment.fromRing(prevPoint, firstPoint, this));
    }
  }
  _createClass(RingIn2, [
    {
      key: "getSweepEvents",
      value: function getSweepEvents() {
        var sweepEvents = [];
        for (var i = 0, iMax = this.segments.length; i < iMax; i++) {
          var segment = this.segments[i];
          sweepEvents.push(segment.leftSE);
          sweepEvents.push(segment.rightSE);
        }
        return sweepEvents;
      },
    },
  ]);
  return RingIn2;
})();
var PolyIn = (function () {
  function PolyIn2(geomPoly, multiPoly) {
    _classCallCheck(this, PolyIn2);
    if (!Array.isArray(geomPoly)) {
      throw new Error("Input geometry is not a valid Polygon or MultiPolygon");
    }
    this.exteriorRing = new RingIn(geomPoly[0], this, true);
    this.bbox = {
      ll: {
        x: this.exteriorRing.bbox.ll.x,
        y: this.exteriorRing.bbox.ll.y,
      },
      ur: {
        x: this.exteriorRing.bbox.ur.x,
        y: this.exteriorRing.bbox.ur.y,
      },
    };
    this.interiorRings = [];
    for (var i = 1, iMax = geomPoly.length; i < iMax; i++) {
      var ring = new RingIn(geomPoly[i], this, false);
      if (ring.bbox.ll.x < this.bbox.ll.x) this.bbox.ll.x = ring.bbox.ll.x;
      if (ring.bbox.ll.y < this.bbox.ll.y) this.bbox.ll.y = ring.bbox.ll.y;
      if (ring.bbox.ur.x > this.bbox.ur.x) this.bbox.ur.x = ring.bbox.ur.x;
      if (ring.bbox.ur.y > this.bbox.ur.y) this.bbox.ur.y = ring.bbox.ur.y;
      this.interiorRings.push(ring);
    }
    this.multiPoly = multiPoly;
  }
  _createClass(PolyIn2, [
    {
      key: "getSweepEvents",
      value: function getSweepEvents() {
        var sweepEvents = this.exteriorRing.getSweepEvents();
        for (var i = 0, iMax = this.interiorRings.length; i < iMax; i++) {
          var ringSweepEvents = this.interiorRings[i].getSweepEvents();
          for (var j = 0, jMax = ringSweepEvents.length; j < jMax; j++) {
            sweepEvents.push(ringSweepEvents[j]);
          }
        }
        return sweepEvents;
      },
    },
  ]);
  return PolyIn2;
})();
var MultiPolyIn = (function () {
  function MultiPolyIn2(geom, isSubject) {
    _classCallCheck(this, MultiPolyIn2);
    if (!Array.isArray(geom)) {
      throw new Error("Input geometry is not a valid Polygon or MultiPolygon");
    }
    try {
      if (typeof geom[0][0][0] === "number") geom = [geom];
    } catch (ex) {}
    this.polys = [];
    this.bbox = {
      ll: {
        x: Number.POSITIVE_INFINITY,
        y: Number.POSITIVE_INFINITY,
      },
      ur: {
        x: Number.NEGATIVE_INFINITY,
        y: Number.NEGATIVE_INFINITY,
      },
    };
    for (var i = 0, iMax = geom.length; i < iMax; i++) {
      var poly = new PolyIn(geom[i], this);
      if (poly.bbox.ll.x < this.bbox.ll.x) this.bbox.ll.x = poly.bbox.ll.x;
      if (poly.bbox.ll.y < this.bbox.ll.y) this.bbox.ll.y = poly.bbox.ll.y;
      if (poly.bbox.ur.x > this.bbox.ur.x) this.bbox.ur.x = poly.bbox.ur.x;
      if (poly.bbox.ur.y > this.bbox.ur.y) this.bbox.ur.y = poly.bbox.ur.y;
      this.polys.push(poly);
    }
    this.isSubject = isSubject;
  }
  _createClass(MultiPolyIn2, [
    {
      key: "getSweepEvents",
      value: function getSweepEvents() {
        var sweepEvents = [];
        for (var i = 0, iMax = this.polys.length; i < iMax; i++) {
          var polySweepEvents = this.polys[i].getSweepEvents();
          for (var j = 0, jMax = polySweepEvents.length; j < jMax; j++) {
            sweepEvents.push(polySweepEvents[j]);
          }
        }
        return sweepEvents;
      },
    },
  ]);
  return MultiPolyIn2;
})();
var RingOut = (function () {
  _createClass(RingOut2, null, [
    {
      key: "factory",
      /* Given the segments from the sweep line pass, compute & return a series
       * of closed rings from all the segments marked to be part of the result */
      value: function factory(allSegments) {
        var ringsOut = [];
        for (var i = 0, iMax = allSegments.length; i < iMax; i++) {
          var segment = allSegments[i];
          if (!segment.isInResult() || segment.ringOut) continue;
          var prevEvent = null;
          var event = segment.leftSE;
          var nextEvent = segment.rightSE;
          var events = [event];
          var startingPoint = event.point;
          var intersectionLEs = [];
          while (true) {
            prevEvent = event;
            event = nextEvent;
            events.push(event);
            if (event.point === startingPoint) break;
            while (true) {
              var availableLEs = event.getAvailableLinkedEvents();
              if (availableLEs.length === 0) {
                var firstPt = events[0].point;
                var lastPt = events[events.length - 1].point;
                throw new Error(
                  "Unable to complete output ring starting at [".concat(
                    firstPt.x,
                    ",",
                  ) +
                    " ".concat(
                      firstPt.y,
                      "]. Last matching segment found ends at",
                    ) +
                    " [".concat(lastPt.x, ", ").concat(lastPt.y, "]."),
                );
              }
              if (availableLEs.length === 1) {
                nextEvent = availableLEs[0].otherSE;
                break;
              }
              var indexLE = null;
              for (var j = 0, jMax = intersectionLEs.length; j < jMax; j++) {
                if (intersectionLEs[j].point === event.point) {
                  indexLE = j;
                  break;
                }
              }
              if (indexLE !== null) {
                var intersectionLE = intersectionLEs.splice(indexLE)[0];
                var ringEvents = events.splice(intersectionLE.index);
                ringEvents.unshift(ringEvents[0].otherSE);
                ringsOut.push(new RingOut2(ringEvents.reverse()));
                continue;
              }
              intersectionLEs.push({
                index: events.length,
                point: event.point,
              });
              var comparator = event.getLeftmostComparator(prevEvent);
              nextEvent = availableLEs.sort(comparator)[0].otherSE;
              break;
            }
          }
          ringsOut.push(new RingOut2(events));
        }
        return ringsOut;
      },
    },
  ]);
  function RingOut2(events) {
    _classCallCheck(this, RingOut2);
    this.events = events;
    for (var i = 0, iMax = events.length; i < iMax; i++) {
      events[i].segment.ringOut = this;
    }
    this.poly = null;
  }
  _createClass(RingOut2, [
    {
      key: "getGeom",
      value: function getGeom2() {
        var prevPt = this.events[0].point;
        var points2 = [prevPt];
        for (var i = 1, iMax = this.events.length - 1; i < iMax; i++) {
          var _pt = this.events[i].point;
          var _nextPt = this.events[i + 1].point;
          if (compareVectorAngles(_pt, prevPt, _nextPt) === 0) continue;
          points2.push(_pt);
          prevPt = _pt;
        }
        if (points2.length === 1) return null;
        var pt = points2[0];
        var nextPt = points2[1];
        if (compareVectorAngles(pt, prevPt, nextPt) === 0) points2.shift();
        points2.push(points2[0]);
        var step = this.isExteriorRing() ? 1 : -1;
        var iStart = this.isExteriorRing() ? 0 : points2.length - 1;
        var iEnd = this.isExteriorRing() ? points2.length : -1;
        var orderedPoints = [];
        for (var _i = iStart; _i != iEnd; _i += step) {
          orderedPoints.push([points2[_i].x, points2[_i].y]);
        }
        return orderedPoints;
      },
    },
    {
      key: "isExteriorRing",
      value: function isExteriorRing() {
        if (this._isExteriorRing === void 0) {
          var enclosing = this.enclosingRing();
          this._isExteriorRing = enclosing ? !enclosing.isExteriorRing() : true;
        }
        return this._isExteriorRing;
      },
    },
    {
      key: "enclosingRing",
      value: function enclosingRing() {
        if (this._enclosingRing === void 0) {
          this._enclosingRing = this._calcEnclosingRing();
        }
        return this._enclosingRing;
      },
      /* Returns the ring that encloses this one, if any */
    },
    {
      key: "_calcEnclosingRing",
      value: function _calcEnclosingRing() {
        var leftMostEvt = this.events[0];
        for (var i = 1, iMax = this.events.length; i < iMax; i++) {
          var evt = this.events[i];
          if (SweepEvent.compare(leftMostEvt, evt) > 0) leftMostEvt = evt;
        }
        var prevSeg = leftMostEvt.segment.prevInResult();
        var prevPrevSeg = prevSeg ? prevSeg.prevInResult() : null;
        while (true) {
          if (!prevSeg) return null;
          if (!prevPrevSeg) return prevSeg.ringOut;
          if (prevPrevSeg.ringOut !== prevSeg.ringOut) {
            if (prevPrevSeg.ringOut.enclosingRing() !== prevSeg.ringOut) {
              return prevSeg.ringOut;
            } else return prevSeg.ringOut.enclosingRing();
          }
          prevSeg = prevPrevSeg.prevInResult();
          prevPrevSeg = prevSeg ? prevSeg.prevInResult() : null;
        }
      },
    },
  ]);
  return RingOut2;
})();
var PolyOut = (function () {
  function PolyOut2(exteriorRing) {
    _classCallCheck(this, PolyOut2);
    this.exteriorRing = exteriorRing;
    exteriorRing.poly = this;
    this.interiorRings = [];
  }
  _createClass(PolyOut2, [
    {
      key: "addInterior",
      value: function addInterior(ring) {
        this.interiorRings.push(ring);
        ring.poly = this;
      },
    },
    {
      key: "getGeom",
      value: function getGeom2() {
        var geom = [this.exteriorRing.getGeom()];
        if (geom[0] === null) return null;
        for (var i = 0, iMax = this.interiorRings.length; i < iMax; i++) {
          var ringGeom = this.interiorRings[i].getGeom();
          if (ringGeom === null) continue;
          geom.push(ringGeom);
        }
        return geom;
      },
    },
  ]);
  return PolyOut2;
})();
var MultiPolyOut = (function () {
  function MultiPolyOut2(rings) {
    _classCallCheck(this, MultiPolyOut2);
    this.rings = rings;
    this.polys = this._composePolys(rings);
  }
  _createClass(MultiPolyOut2, [
    {
      key: "getGeom",
      value: function getGeom2() {
        var geom = [];
        for (var i = 0, iMax = this.polys.length; i < iMax; i++) {
          var polyGeom = this.polys[i].getGeom();
          if (polyGeom === null) continue;
          geom.push(polyGeom);
        }
        return geom;
      },
    },
    {
      key: "_composePolys",
      value: function _composePolys(rings) {
        var polys = [];
        for (var i = 0, iMax = rings.length; i < iMax; i++) {
          var ring = rings[i];
          if (ring.poly) continue;
          if (ring.isExteriorRing()) polys.push(new PolyOut(ring));
          else {
            var enclosingRing = ring.enclosingRing();
            if (!enclosingRing.poly) polys.push(new PolyOut(enclosingRing));
            enclosingRing.poly.addInterior(ring);
          }
        }
        return polys;
      },
    },
  ]);
  return MultiPolyOut2;
})();
var SweepLine = (function () {
  function SweepLine2(queue) {
    var comparator =
      arguments.length > 1 && arguments[1] !== void 0
        ? arguments[1]
        : Segment.compare;
    _classCallCheck(this, SweepLine2);
    this.queue = queue;
    this.tree = new splay_esm_default(comparator);
    this.segments = [];
  }
  _createClass(SweepLine2, [
    {
      key: "process",
      value: function process2(event) {
        var segment = event.segment;
        var newEvents = [];
        if (event.consumedBy) {
          if (event.isLeft) this.queue.remove(event.otherSE);
          else this.tree.remove(segment);
          return newEvents;
        }
        var node = event.isLeft
          ? this.tree.insert(segment)
          : this.tree.find(segment);
        if (!node)
          throw new Error(
            "Unable to find segment #".concat(segment.id, " ") +
              "["
                .concat(segment.leftSE.point.x, ", ")
                .concat(segment.leftSE.point.y, "] -> ") +
              "["
                .concat(segment.rightSE.point.x, ", ")
                .concat(segment.rightSE.point.y, "] ") +
              "in SweepLine tree. Please submit a bug report.",
          );
        var prevNode = node;
        var nextNode = node;
        var prevSeg = void 0;
        var nextSeg = void 0;
        while (prevSeg === void 0) {
          prevNode = this.tree.prev(prevNode);
          if (prevNode === null) prevSeg = null;
          else if (prevNode.key.consumedBy === void 0) prevSeg = prevNode.key;
        }
        while (nextSeg === void 0) {
          nextNode = this.tree.next(nextNode);
          if (nextNode === null) nextSeg = null;
          else if (nextNode.key.consumedBy === void 0) nextSeg = nextNode.key;
        }
        if (event.isLeft) {
          var prevMySplitter = null;
          if (prevSeg) {
            var prevInter = prevSeg.getIntersection(segment);
            if (prevInter !== null) {
              if (!segment.isAnEndpoint(prevInter)) prevMySplitter = prevInter;
              if (!prevSeg.isAnEndpoint(prevInter)) {
                var newEventsFromSplit = this._splitSafely(prevSeg, prevInter);
                for (
                  var i = 0, iMax = newEventsFromSplit.length;
                  i < iMax;
                  i++
                ) {
                  newEvents.push(newEventsFromSplit[i]);
                }
              }
            }
          }
          var nextMySplitter = null;
          if (nextSeg) {
            var nextInter = nextSeg.getIntersection(segment);
            if (nextInter !== null) {
              if (!segment.isAnEndpoint(nextInter)) nextMySplitter = nextInter;
              if (!nextSeg.isAnEndpoint(nextInter)) {
                var _newEventsFromSplit = this._splitSafely(nextSeg, nextInter);
                for (
                  var _i = 0, _iMax = _newEventsFromSplit.length;
                  _i < _iMax;
                  _i++
                ) {
                  newEvents.push(_newEventsFromSplit[_i]);
                }
              }
            }
          }
          if (prevMySplitter !== null || nextMySplitter !== null) {
            var mySplitter = null;
            if (prevMySplitter === null) mySplitter = nextMySplitter;
            else if (nextMySplitter === null) mySplitter = prevMySplitter;
            else {
              var cmpSplitters = SweepEvent.comparePoints(
                prevMySplitter,
                nextMySplitter,
              );
              mySplitter = cmpSplitters <= 0 ? prevMySplitter : nextMySplitter;
            }
            this.queue.remove(segment.rightSE);
            newEvents.push(segment.rightSE);
            var _newEventsFromSplit2 = segment.split(mySplitter);
            for (
              var _i2 = 0, _iMax2 = _newEventsFromSplit2.length;
              _i2 < _iMax2;
              _i2++
            ) {
              newEvents.push(_newEventsFromSplit2[_i2]);
            }
          }
          if (newEvents.length > 0) {
            this.tree.remove(segment);
            newEvents.push(event);
          } else {
            this.segments.push(segment);
            segment.prev = prevSeg;
          }
        } else {
          if (prevSeg && nextSeg) {
            var inter = prevSeg.getIntersection(nextSeg);
            if (inter !== null) {
              if (!prevSeg.isAnEndpoint(inter)) {
                var _newEventsFromSplit3 = this._splitSafely(prevSeg, inter);
                for (
                  var _i3 = 0, _iMax3 = _newEventsFromSplit3.length;
                  _i3 < _iMax3;
                  _i3++
                ) {
                  newEvents.push(_newEventsFromSplit3[_i3]);
                }
              }
              if (!nextSeg.isAnEndpoint(inter)) {
                var _newEventsFromSplit4 = this._splitSafely(nextSeg, inter);
                for (
                  var _i4 = 0, _iMax4 = _newEventsFromSplit4.length;
                  _i4 < _iMax4;
                  _i4++
                ) {
                  newEvents.push(_newEventsFromSplit4[_i4]);
                }
              }
            }
          }
          this.tree.remove(segment);
        }
        return newEvents;
      },
      /* Safely split a segment that is currently in the datastructures
       * IE - a segment other than the one that is currently being processed. */
    },
    {
      key: "_splitSafely",
      value: function _splitSafely(seg, pt) {
        this.tree.remove(seg);
        var rightSE = seg.rightSE;
        this.queue.remove(rightSE);
        var newEvents = seg.split(pt);
        newEvents.push(rightSE);
        if (seg.consumedBy === void 0) this.tree.insert(seg);
        return newEvents;
      },
    },
  ]);
  return SweepLine2;
})();
var POLYGON_CLIPPING_MAX_QUEUE_SIZE =
  (typeof process !== "undefined" &&
    process.env.POLYGON_CLIPPING_MAX_QUEUE_SIZE) ||
  1e6;
var POLYGON_CLIPPING_MAX_SWEEPLINE_SEGMENTS =
  (typeof process !== "undefined" &&
    process.env.POLYGON_CLIPPING_MAX_SWEEPLINE_SEGMENTS) ||
  1e6;
var Operation = (function () {
  function Operation2() {
    _classCallCheck(this, Operation2);
  }
  _createClass(Operation2, [
    {
      key: "run",
      value: function run(type, geom, moreGeoms) {
        operation.type = type;
        rounder.reset();
        var multipolys = [new MultiPolyIn(geom, true)];
        for (var i = 0, iMax = moreGeoms.length; i < iMax; i++) {
          multipolys.push(new MultiPolyIn(moreGeoms[i], false));
        }
        operation.numMultiPolys = multipolys.length;
        if (operation.type === "difference") {
          var subject = multipolys[0];
          var _i = 1;
          while (_i < multipolys.length) {
            if (getBboxOverlap(multipolys[_i].bbox, subject.bbox) !== null)
              _i++;
            else multipolys.splice(_i, 1);
          }
        }
        if (operation.type === "intersection") {
          for (var _i2 = 0, _iMax = multipolys.length; _i2 < _iMax; _i2++) {
            var mpA = multipolys[_i2];
            for (var j = _i2 + 1, jMax = multipolys.length; j < jMax; j++) {
              if (getBboxOverlap(mpA.bbox, multipolys[j].bbox) === null)
                return [];
            }
          }
        }
        var queue = new splay_esm_default(SweepEvent.compare);
        for (var _i3 = 0, _iMax2 = multipolys.length; _i3 < _iMax2; _i3++) {
          var sweepEvents = multipolys[_i3].getSweepEvents();
          for (var _j = 0, _jMax = sweepEvents.length; _j < _jMax; _j++) {
            queue.insert(sweepEvents[_j]);
            if (queue.size > POLYGON_CLIPPING_MAX_QUEUE_SIZE) {
              throw new Error(
                "Infinite loop when putting segment endpoints in a priority queue (queue size too big). Please file a bug report.",
              );
            }
          }
        }
        var sweepLine = new SweepLine(queue);
        var prevQueueSize = queue.size;
        var node = queue.pop();
        while (node) {
          var evt = node.key;
          if (queue.size === prevQueueSize) {
            var seg = evt.segment;
            throw new Error(
              "Unable to pop() ".concat(
                evt.isLeft ? "left" : "right",
                " SweepEvent ",
              ) +
                "["
                  .concat(evt.point.x, ", ")
                  .concat(evt.point.y, "] from segment #")
                  .concat(seg.id, " ") +
                "["
                  .concat(seg.leftSE.point.x, ", ")
                  .concat(seg.leftSE.point.y, "] -> ") +
                "["
                  .concat(seg.rightSE.point.x, ", ")
                  .concat(seg.rightSE.point.y, "] from queue. ") +
                "Please file a bug report.",
            );
          }
          if (queue.size > POLYGON_CLIPPING_MAX_QUEUE_SIZE) {
            throw new Error(
              "Infinite loop when passing sweep line over endpoints (queue size too big). Please file a bug report.",
            );
          }
          if (
            sweepLine.segments.length > POLYGON_CLIPPING_MAX_SWEEPLINE_SEGMENTS
          ) {
            throw new Error(
              "Infinite loop when passing sweep line over endpoints (too many sweep line segments). Please file a bug report.",
            );
          }
          var newEvents = sweepLine.process(evt);
          for (var _i4 = 0, _iMax3 = newEvents.length; _i4 < _iMax3; _i4++) {
            var _evt = newEvents[_i4];
            if (_evt.consumedBy === void 0) queue.insert(_evt);
          }
          prevQueueSize = queue.size;
          node = queue.pop();
        }
        rounder.reset();
        var ringsOut = RingOut.factory(sweepLine.segments);
        var result = new MultiPolyOut(ringsOut);
        return result.getGeom();
      },
    },
  ]);
  return Operation2;
})();
var operation = new Operation();
var union = function union2(geom) {
  for (
    var _len = arguments.length,
      moreGeoms = new Array(_len > 1 ? _len - 1 : 0),
      _key = 1;
    _key < _len;
    _key++
  ) {
    moreGeoms[_key - 1] = arguments[_key];
  }
  return operation.run("union", geom, moreGeoms);
};
var intersection$1 = function intersection3(geom) {
  for (
    var _len2 = arguments.length,
      moreGeoms = new Array(_len2 > 1 ? _len2 - 1 : 0),
      _key2 = 1;
    _key2 < _len2;
    _key2++
  ) {
    moreGeoms[_key2 - 1] = arguments[_key2];
  }
  return operation.run("intersection", geom, moreGeoms);
};
var xor = function xor2(geom) {
  for (
    var _len3 = arguments.length,
      moreGeoms = new Array(_len3 > 1 ? _len3 - 1 : 0),
      _key3 = 1;
    _key3 < _len3;
    _key3++
  ) {
    moreGeoms[_key3 - 1] = arguments[_key3];
  }
  return operation.run("xor", geom, moreGeoms);
};
var difference = function difference2(subjectGeom) {
  for (
    var _len4 = arguments.length,
      clippingGeoms = new Array(_len4 > 1 ? _len4 - 1 : 0),
      _key4 = 1;
    _key4 < _len4;
    _key4++
  ) {
    clippingGeoms[_key4 - 1] = arguments[_key4];
  }
  return operation.run("difference", subjectGeom, clippingGeoms);
};
var index = {
  union,
  intersection: intersection$1,
  xor,
  difference,
};
var polygon_clipping_esm_default = index;

// node_modules/@turf/intersect/dist/es/index.js
function intersect(poly1, poly2, options) {
  if (options === void 0) {
    options = {};
  }
  var geom1 = getGeom(poly1);
  var geom2 = getGeom(poly2);
  var intersection4 = polygon_clipping_esm_default.intersection(
    geom1.coordinates,
    geom2.coordinates,
  );
  if (intersection4.length === 0) return null;
  if (intersection4.length === 1)
    return polygon(intersection4[0], options.properties);
  return multiPolygon(intersection4, options.properties);
}

export {
  earthRadius,
  factors,
  unitsFactors,
  areaFactors,
  feature,
  geometry,
  point,
  points,
  polygon,
  polygons,
  lineString,
  lineStrings,
  featureCollection,
  multiLineString,
  multiPoint,
  multiPolygon,
  geometryCollection,
  round,
  radiansToLength,
  lengthToRadians,
  lengthToDegrees,
  bearingToAzimuth,
  radiansToDegrees,
  degreesToRadians,
  convertLength,
  convertArea,
  isNumber,
  isObject,
  validateBBox,
  validateId,
  es_exports,
  coordEach,
  coordReduce,
  propEach,
  propReduce,
  featureEach,
  featureReduce,
  coordAll,
  geomEach,
  geomReduce,
  flattenEach,
  flattenReduce,
  segmentEach,
  segmentReduce,
  lineEach,
  lineReduce,
  findSegment,
  findPoint,
  es_exports2,
  getCoord,
  getCoords,
  containsNumber,
  geojsonType,
  featureOf,
  collectionOf,
  getGeom,
  getType,
  es_exports3,
  es_default,
  area,
  es_default2,
  randomPosition,
  randomPoint,
  randomPolygon,
  randomLineString,
  es_exports4,
  polygon_clipping_esm_default,
  intersect,
};
/*! Bundled license information:

splaytree/dist/splay.esm.js:
  (**
   * splaytree v3.1.2
   * Fast Splay tree for Node and browser
   *
   * @author Alexander Milevski <info@w8r.name>
   * @license MIT
   * @preserve
   *)
  (*! *****************************************************************************
  Copyright (c) Microsoft Corporation. All rights reserved.
  Licensed under the Apache License, Version 2.0 (the "License"); you may not use
  this file except in compliance with the License. You may obtain a copy of the
  License at http://www.apache.org/licenses/LICENSE-2.0
  
  THIS CODE IS PROVIDED ON AN *AS IS* BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
  KIND, EITHER EXPRESS OR IMPLIED, INCLUDING WITHOUT LIMITATION ANY IMPLIED
  WARRANTIES OR CONDITIONS OF TITLE, FITNESS FOR A PARTICULAR PURPOSE,
  MERCHANTABLITY OR NON-INFRINGEMENT.
  
  See the Apache Version 2.0 License for specific language governing permissions
  and limitations under the License.
  ***************************************************************************** *)
*/
//# sourceMappingURL=chunk-76NUHOAQ.js.map

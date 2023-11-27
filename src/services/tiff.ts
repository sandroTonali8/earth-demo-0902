import { Math as CMath, Rectangle } from "cesium";
import { Pool, fromUrl as tiffFromUrl } from "geotiff";
import proj4 from "proj4-fully-loaded";

import type { GeoTIFFImage } from "geotiff";

let workerPool: Pool;
function getWorkerPool() {
  if (!workerPool) {
    workerPool = new Pool();
  }
  return workerPool;
}

function getImageBBox(image: GeoTIFFImage) {
  const bbox = image.getBoundingBox();
  const code = +(
    image.geoKeys.ProjectedCSTypeGeoKey ?? image.geoKeys.GeographicTypeGeoKey
  );
  let rectangle = Rectangle.fromDegrees(...bbox);
  if (code !== 4326) {
    const proj = proj4(`EPSG:${code}`, "EPSG:4326").forward;
    const leftBottom = proj([bbox[0], bbox[1]]);
    const rightTop = proj([bbox[2], bbox[3]]);
    rectangle = Rectangle.fromDegrees(
      leftBottom[0],
      leftBottom[1],
      rightTop[0],
      rightTop[1],
    );
  }
  return rectangle;
}

function getXYInRectangle(
  image: GeoTIFFImage,
  rectangle: Rectangle,
  points: number[][],
) {
  const { west, south, north, width: lonWidth } = rectangle;
  const width = image.getWidth();
  const height = image.getHeight();

  const result = points.map((pos) => {
    const longitude = (pos[0] / 180) * Math.PI;
    const latitude = (pos[1] / 180) * Math.PI;
    let lonGap = longitude - west;
    // 处理跨180°经线的情况
    if (longitude < 0 && west > 0) {
      lonGap += Math.PI * 2;
    }

    const posX = ~~(Math.abs(lonGap / lonWidth) * width);
    const posY = ~~(Math.abs((north - latitude) / (north - south)) * height);
    return [posX, posY];
  });
  return result;
}

export interface GetTifValueParams {
  positions: number[][];
  urls: string[];
}

/** 根据图层id和点位查询tif影像的值 */
export async function getTifValueByPos(
  data: GetTifValueParams,
): Promise<(number | null)[][]> {
  const pool = getWorkerPool();
  const res = await Promise.all(
    data.urls.map(async (url) => {
      const res = await tiffFromUrl(url);
      const image = await res.getImage();
      const noData = image.getGDALNoData();
      const rectangle = getImageBBox(image);

      return await Promise.all(
        data.positions.map(async (pos) => {
          const [posX, posY] = getXYInRectangle(image, rectangle, [pos])[0];

          const result = (await image.readRasters({
            window: [posX, posY, posX + 1, posY + 1],
            height: 1,
            width: 1,
            pool,
          })) as any;
          const value = result[0][0];
          return noData === value ? null : value;
        }),
      );
    }),
  );
  return res;
}

function getWindow(
  image: GeoTIFFImage,
  rectangle: Rectangle,
  bbox?: number[] | null,
) {
  const width = image.getWidth();
  const height = image.getHeight();
  let window = [0, 0, width, height];
  if (bbox) {
    const [west, south, east, north] = bbox;
    const [leftBottom, rightTop] = getXYInRectangle(image, rectangle, [
      [west, south],
      [east, north],
    ]);
    window = [leftBottom[0], rightTop[1], rightTop[0], leftBottom[1]];
    if (window[2] < window[0]) {
      window[2] = image.getWidth();
    }
  }
  return window;
}

export async function getTiffData(data: {
  url: string;
  bbox?: number[] | null;
  interleave?: boolean;
  height?: number;
  width?: number;
  maxSize?: number;
}) {
  const pool = getWorkerPool();
  const { url, bbox, interleave, height, width, maxSize } = data;
  const res = await tiffFromUrl(url);
  const count = await res.getImageCount();

  let index = 0;
  const image0 = await res.getImage();
  const rectangle = getImageBBox(image0);

  let image = image0;
  let window = getWindow(image, rectangle, bbox);
  while (
    maxSize &&
    ++index < count &&
    (window[2] - window[0] > maxSize || window[3] - window[1] > maxSize)
  ) {
    image = await res.getImage(index);
    window = getWindow(image, rectangle, bbox);
  }

  const result = (await image.readRasters({
    window,
    height,
    width,
    interleave,
    pool,
  })) as unknown as number[][];

  const { west, south, east, north } = rectangle;

  return {
    data: result,
    bbox: bbox ?? [west, south, east, north].map(CMath.toDegrees),
    gdal: image0.getGDALMetadata(0) as {
      STATISTICS_MAXIMUM: string;
      STATISTICS_MEAN: string;
      STATISTICS_MINIMUM: string;
      STATISTICS_STDDEV: string;
    },
  };
}

export interface GetTifHistogramsParams {
  urls: string[];
  geometry?: number[] | null;
  maxSize?: number;
}
/** 获取tiff的直方图 */
export async function getTifHistograms(data: GetTifHistogramsParams) {
  const geometry = data.geometry;

  const res = await Promise.all(
    data.urls.map(async (url) => {
      try {
        const result = (
          await getTiffData({
            url,
            bbox: geometry,
            maxSize: data.maxSize,
          })
        ).data;
        const histograms: Record<number, number> = {};
        result[0].map((item: number) => {
          if (histograms[item] === undefined) histograms[item] = 0;
          histograms[item] += 1;
        });
        return histograms;
      } catch (e) {
        console.log(e);
        return [];
      }
    }),
  );
  return res;
}

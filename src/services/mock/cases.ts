import { Layer } from "@/typings/layer";

export const caseDetailList = [
  {
    id: "corrected_coastlines",
    layerName: "corrected_coastlines",
    url: "https://data-for-ee.oss-cn-hongkong.aliyuncs.com/DataTrans-Earth-Explorer-GeoJson/corrected_coastlines.geojson",
    method: "geojson",
  },
  {
    id: "coastlines_before_corrected",
    layerName: "coastlines_before_corrected",
    url: "https://data-for-ee.oss-cn-hongkong.aliyuncs.com/DataTrans-Earth-Explorer-GeoJson/coastlines_before_corrected.geojson",
    method: "geojson",
  },
];

export const caseList = [
  {
    id: "corrected_coastlines",
    title: "Corrected coastlines",
    myddeUrl:
      "https://mydde.deep-time.org/org-portal/MyDDE/project/6566aad150bf1dfda01b729e",
  },
  {
    id: "coastlines_before_corrected",
    title: "Coastlines before corrected",
    myddeUrl:
      "https://mydde.deep-time.org/org-portal/MyDDE/project/6566aad150bf1dfda01b729e",
  },
];

import { Layer } from "@/typings/layer";

export const caseDetailList = [
  {
    id: "corrected_coastlines",
    layerName: "corrected_coastlines",
    url: "https://data-for-ee.oss-cn-hongkong.aliyuncs.com/DataTrans-Earth-Explorer-GeoJson/corrected_coastlines.geojson",
    method: "geojson",
    desc: "With the growth of geological and geographical information, we need to continuously update and improve models of ancient organism distribution environments. Accurately reconstructing ancient coastlines is important for understanding changes in organism distribution and diversity. Currently, there are various prediction models for the variation of continental shallow sea ranges in academia. This model establishes a framework that can correct paleo-coastlines by integrating digital paleogeographic datasets and combining fossil distribution data from paleobiology databases.",
  },
  {
    id: "coastlines_before_corrected",
    layerName: "coastlines_before_corrected",
    url: "https://data-for-ee.oss-cn-hongkong.aliyuncs.com/DataTrans-Earth-Explorer-GeoJson/coastlines_before_corrected.geojson",
    method: "geojson",
    desc: "With the growth of geological and geographical information, we need to continuously update and improve models of ancient organism distribution environments. Accurately reconstructing ancient coastlines is important for understanding changes in organism distribution and diversity. Currently, there are various prediction models for the variation of continental shallow sea ranges in academia. This model establishes a framework that can correct paleo-coastlines by integrating digital paleogeographic datasets and combining fossil distribution data from paleobiology databases.",
  },

  {
    id: "waterfluxes",
    layerName: "water fluxes",
    url: "https://data-for-ee.oss-cn-hongkong.aliyuncs.com/DataTrans-Earth-Explorer-GeoJson/flow_80Ma.geojson",
    method: "geojson",
    desc: "This work reproduces the paper published in Science 《Hundred million years of landscape dynamics from catchment to global scale》Salles, T., Husson, L., Rey, P., Mallard, C., Zahirovic, S., Boggiani, B.H., Coltice, N., and Arnould, M., 2023, Hundred million years of landscape dynamics from catchment to global scale: Science, v. 379, p. 918–923, doi:10.1126/science.add2541.",
  },
  {
    id: "sedimentfluxes",
    layerName: "sediment fluxes",
    url: "https://data-for-ee.oss-cn-hongkong.aliyuncs.com/DataTrans-Earth-Explorer-GeoJson/sed_80Ma.geojson",
    method: "geojson",
    desc: "This work reproduces the paper published in Science 《Hundred million years of landscape dynamics from catchment to global scale》Salles, T., Husson, L., Rey, P., Mallard, C., Zahirovic, S., Boggiani, B.H., Coltice, N., and Arnould, M., 2023, Hundred million years of landscape dynamics from catchment to global scale: Science, v. 379, p. 918–923, doi:10.1126/science.add2541.",
  },

  {
    id: "IDW_modified",
    layerName: "IDW_modified.tif",
    url: "https://data-for-ee.oss-cn-hongkong.aliyuncs.com/DataTrans-Earth-Explorer-CogTiff/loessPlateau/COGIDW_modified.tif",
    method: "tiff",
    desc: "The objective of this case is to use geographic interpolation methods based on DEM and bedrock surface data to rebuild the underlying paleotopography in loess regions, and to study the inheritance of modern topography. This case provides an inspiration for paleotopography reconstruction by combining digital elevation models and geological maps. The result is also an important basis for exploring the evolutionary processes of the Loess Plateau.",
  },
  {
    id: "IDW_Soil",
    layerName: "IDW_Soil.tif",
    url: "https://data-for-ee.oss-cn-hongkong.aliyuncs.com/DataTrans-Earth-Explorer-CogTiff/loessPlateau/COGIDW_Soil.tif",
    method: "tiff",
    desc: "The objective of this case is to use geographic interpolation methods based on DEM and bedrock surface data to rebuild the underlying paleotopography in loess regions, and to study the inheritance of modern topography. This case provides an inspiration for paleotopography reconstruction by combining digital elevation models and geological maps. The result is also an important basis for exploring the evolutionary processes of the Loess Plateau.",
  },
  {
    id: "Kriging_modified",
    layerName: "Kriging_modified.tif",
    url: "https://data-for-ee.oss-cn-hongkong.aliyuncs.com/DataTrans-Earth-Explorer-CogTiff/loessPlateau/GOCKriging_modified.tif",
    method: "tiff",
    desc: "The objective of this case is to use geographic interpolation methods based on DEM and bedrock surface data to rebuild the underlying paleotopography in loess regions, and to study the inheritance of modern topography. This case provides an inspiration for paleotopography reconstruction by combining digital elevation models and geological maps. The result is also an important basis for exploring the evolutionary processes of the Loess Plateau.",
  },
  {
    id: "Kriging_Soil",
    layerName: "Kriging_Soil.tif",
    url: "https://data-for-ee.oss-cn-hongkong.aliyuncs.com/DataTrans-Earth-Explorer-CogTiff/loessPlateau/COGKriging_Soil.tif",
    method: "tiff",
    desc: "The objective of this case is to use geographic interpolation methods based on DEM and bedrock surface data to rebuild the underlying paleotopography in loess regions, and to study the inheritance of modern topography. This case provides an inspiration for paleotopography reconstruction by combining digital elevation models and geological maps. The result is also an important basis for exploring the evolutionary processes of the Loess Plateau.",
  },
  {
    id: "NN_modified",
    layerName: "NN_modified.tif",
    url: "https://data-for-ee.oss-cn-hongkong.aliyuncs.com/DataTrans-Earth-Explorer-CogTiff/loessPlateau/COGNN_modified.tif",
    method: "tiff",
    desc: "The objective of this case is to use geographic interpolation methods based on DEM and bedrock surface data to rebuild the underlying paleotopography in loess regions, and to study the inheritance of modern topography. This case provides an inspiration for paleotopography reconstruction by combining digital elevation models and geological maps. The result is also an important basis for exploring the evolutionary processes of the Loess Plateau.",
  },
  {
    id: "NN_Soil",
    layerName: "NN_Soil.tif",
    url: "https://data-for-ee.oss-cn-hongkong.aliyuncs.com/DataTrans-Earth-Explorer-CogTiff/loessPlateau/COGNN_Soil.tif",
    method: "tiff",
    desc: "The objective of this case is to use geographic interpolation methods based on DEM and bedrock surface data to rebuild the underlying paleotopography in loess regions, and to study the inheritance of modern topography. This case provides an inspiration for paleotopography reconstruction by combining digital elevation models and geological maps. The result is also an important basis for exploring the evolutionary processes of the Loess Plateau.",
  },
  {
    id: "Tin_modified",
    layerName: "Tin_modified.tif",
    url: "https://data-for-ee.oss-cn-hongkong.aliyuncs.com/DataTrans-Earth-Explorer-CogTiff/loessPlateau/COGTin_modified.tif",
    method: "tiff",
    desc: "The objective of this case is to use geographic interpolation methods based on DEM and bedrock surface data to rebuild the underlying paleotopography in loess regions, and to study the inheritance of modern topography. This case provides an inspiration for paleotopography reconstruction by combining digital elevation models and geological maps. The result is also an important basis for exploring the evolutionary processes of the Loess Plateau.",
  },
  {
    id: "Tin_Soil",
    layerName: "Tin_Soil.tif",
    url: "https://data-for-ee.oss-cn-hongkong.aliyuncs.com/DataTrans-Earth-Explorer-CogTiff/loessPlateau/COGTin_Soil.tif",
    method: "tiff",
    desc: "The objective of this case is to use geographic interpolation methods based on DEM and bedrock surface data to rebuild the underlying paleotopography in loess regions, and to study the inheritance of modern topography. This case provides an inspiration for paleotopography reconstruction by combining digital elevation models and geological maps. The result is also an important basis for exploring the evolutionary processes of the Loess Plateau.",
  },
];

export const caseList = [
  {
    id: "corrected_coastlines",
    title: "Corrected coastlines",
    myddeUrl:
      "https://mydde.deep-time.org/org-portal/MyDDE/project/6566aad150bf1dfda01b729e",
    subjectId: 999,
  },
  {
    id: "coastlines_before_corrected",
    title: "Coastlines before corrected",
    myddeUrl:
      "https://mydde.deep-time.org/org-portal/MyDDE/project/6566aad150bf1dfda01b729e",
    subjectId: 999,
  },

  {
    id: "waterfluxes",
    title: "water fluxes",
    myddeUrl:
      "https://mydde.deep-time.org/org/MyDDE/coc-invitation/d8b61d4b767e5b592103b801#",
    subjectId: 888,
  },
  {
    id: "sedimentfluxes",
    title: "sediment fluxes",
    myddeUrl:
      "https://mydde.deep-time.org/org/MyDDE/coc-invitation/d8b61d4b767e5b592103b801#",
    subjectId: 888,
  },

  {
    id: "IDW_modified",
    title: "IDW_modified.tif",
    myddeUrl:
      "https://mydde.deep-time.org/org/MyDDE/coc-invitation/d8b61d4b767e5b592103b801#",
    subjectId: 777,
  },
  {
    id: "IDW_Soil",
    title: "IDW_Soil.tif",
    myddeUrl:
      "https://mydde.deep-time.org/org/MyDDE/coc-invitation/d8b61d4b767e5b592103b801#",
    subjectId: 777,
  },
  {
    id: "Kriging_modified",
    title: "Kriging_modified.tif",
    myddeUrl:
      "https://mydde.deep-time.org/org/MyDDE/coc-invitation/d8b61d4b767e5b592103b801#",
    subjectId: 777,
  },
  {
    id: "Kriging_Soil",
    title: "Kriging_Soil.tif",
    myddeUrl:
      "https://mydde.deep-time.org/org/MyDDE/coc-invitation/d8b61d4b767e5b592103b801#",
    subjectId: 777,
  },
  {
    id: "NN_modified",
    title: "NN_modified.tif",
    myddeUrl:
      "https://mydde.deep-time.org/org/MyDDE/coc-invitation/d8b61d4b767e5b592103b801#",
    subjectId: 777,
  },
  {
    id: "NN_Soil",
    title: "NN_Soil.tif",
    myddeUrl:
      "https://mydde.deep-time.org/org/MyDDE/coc-invitation/d8b61d4b767e5b592103b801#",
    subjectId: 777,
  },
  {
    id: "Tin_modified",
    title: "Tin_modified.tif",
    myddeUrl:
      "https://mydde.deep-time.org/org/MyDDE/coc-invitation/d8b61d4b767e5b592103b801#",
    subjectId: 777,
  },
  {
    id: "Tin_Soil",
    title: "Tin_Soil.tif",
    myddeUrl:
      "https://mydde.deep-time.org/org/MyDDE/coc-invitation/d8b61d4b767e5b592103b801#",
    subjectId: 777,
  },
];

export const caseDataSetList = [
  {
    id: "goSPLmodellingresultsXXma",
    title: "goSPL modelling results XXma",
    myddeUrl:
      "https://mydde.deep-time.org/org/MyDDE/coc-invitation/d8b61d4b767e5b592103b801#",
    subjectId: 888,
  },
];

export const caseDatasetDetail = [
  {
    id: "goSPLmodellingresultsXXma",
    title: "goSPL modelling results XXma",
    children: [
      {
        id: "COGdata65Ma",
        layerName: "COGdata65Ma",
        url: "https://data-for-ee.oss-cn-hongkong.aliyuncs.com/DataTrans-Earth-Explorer-CogTiff/dataset/COGdata65Ma.tif",
        method: "tiff",
      },
      {
        id: "COGdata60Ma",
        layerName: "COGdata60Ma",
        url: "https://data-for-ee.oss-cn-hongkong.aliyuncs.com/DataTrans-Earth-Explorer-CogTiff/dataset/COGdata60Ma.tif",
        method: "tiff",
      },
      {
        id: "COGdata100Ma",
        layerName: "COGdata100Ma",
        url: "https://data-for-ee.oss-cn-hongkong.aliyuncs.com/DataTrans-Earth-Explorer-CogTiff/dataset/COGdata100Ma.tif",
        method: "tiff",
      },
      {
        id: "COGdata95Ma",
        layerName: "COGdata95Ma",
        url: "https://data-for-ee.oss-cn-hongkong.aliyuncs.com/DataTrans-Earth-Explorer-CogTiff/dataset/COGdata95Ma.tif",
        method: "tiff",
      },
      {
        id: "COGdata90Ma",
        layerName: "COGdata90Ma",
        url: "https://data-for-ee.oss-cn-hongkong.aliyuncs.com/DataTrans-Earth-Explorer-CogTiff/dataset/COGdata90Ma.tif",
        method: "tiff",
      },
      {
        id: "COGdata85Ma",
        layerName: "COGdata85Ma",
        url: "https://data-for-ee.oss-cn-hongkong.aliyuncs.com/DataTrans-Earth-Explorer-CogTiff/dataset/COGdata85Ma.tif",
        method: "tiff",
      },
      {
        id: "COGdata80Ma",
        layerName: "COGdata80Ma",
        url: "https://data-for-ee.oss-cn-hongkong.aliyuncs.com/DataTrans-Earth-Explorer-CogTiff/dataset/COGdata80Ma.tif",
        method: "tiff",
      },
      {
        id: "COGdata75Ma",
        layerName: "COGdata75Ma",
        url: "https://data-for-ee.oss-cn-hongkong.aliyuncs.com/DataTrans-Earth-Explorer-CogTiff/dataset/COGdata75Ma.tif",
        method: "tiff",
      },
      {
        id: "COGdata70Ma",
        layerName: "COGdata70Ma",
        url: "https://data-for-ee.oss-cn-hongkong.aliyuncs.com/DataTrans-Earth-Explorer-CogTiff/dataset/COGdata70Ma.tif",
        method: "tiff",
      },
    ],
    desc: "This work reproduces the paper published in Science 《Hundred million years of landscape dynamics from catchment to global scale》Salles, T., Husson, L., Rey, P., Mallard, C., Zahirovic, S., Boggiani, B.H., Coltice, N., and Arnould, M., 2023, Hundred million years of landscape dynamics from catchment to global scale: Science, v. 379, p. 918–923, doi:10.1126/science.add2541.",
    method: "tiff",
  },
];

import { Layer } from "@/typings/layer";

export const caseDetailList = [
  {
    id: "corrected_coastlines",
    layerName: "Corrected coastlines",
    url: "https://data-for-ee.oss-cn-hongkong.aliyuncs.com/DataTrans-Earth-Explorer-GeoJson/corrected_coastlines.geojson",
    method: "geojson",
    desc: "With the growth of geological and geographical information, we need to continuously update and improve models of ancient organism distribution environments. Accurately reconstructing ancient coastlines is important for understanding changes in organism distribution and diversity. Currently, there are various prediction models for the variation of continental shallow sea ranges in academia. This model establishes a framework that can correct paleo-coastlines by integrating digital paleogeographic datasets and combining fossil distribution data from paleobiology databases.",
  },
  {
    id: "coastlines_before_corrected",
    layerName: "Coastlines before corrected",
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
    id: "COGdata65Ma",
    layerName: "goSPL modelling results COG data65Ma",
    url: "https://data-for-ee.oss-cn-hongkong.aliyuncs.com/DataTrans-Earth-Explorer-CogTiff/dataset/COGdata65Ma.tif",
    method: "tiff",
    desc: "This work reproduces the paper published in Science 《Hundred million years of landscape dynamics from catchment to global scale》Salles, T., Husson, L., Rey, P., Mallard, C., Zahirovic, S., Boggiani, B.H., Coltice, N., and Arnould, M., 2023, Hundred million years of landscape dynamics from catchment to global scale: Science, v. 379, p. 918–923, doi:10.1126/science.add2541.",
  },
  {
    id: "COGdata60Ma",
    layerName: "goSPL modelling results COG data60Ma",
    url: "https://data-for-ee.oss-cn-hongkong.aliyuncs.com/DataTrans-Earth-Explorer-CogTiff/dataset/COGdata60Ma.tif",
    method: "tiff",
    desc: "This work reproduces the paper published in Science 《Hundred million years of landscape dynamics from catchment to global scale》Salles, T., Husson, L., Rey, P., Mallard, C., Zahirovic, S., Boggiani, B.H., Coltice, N., and Arnould, M., 2023, Hundred million years of landscape dynamics from catchment to global scale: Science, v. 379, p. 918–923, doi:10.1126/science.add2541.",
  },
  {
    id: "COGdata100Ma",
    layerName: "goSPL modelling results COG data100Ma",
    method: "tiff",
    url: "https://data-for-ee.oss-cn-hongkong.aliyuncs.com/DataTrans-Earth-Explorer-CogTiff/dataset/COGdata100Ma.tif",
    desc: "This work reproduces the paper published in Science 《Hundred million years of landscape dynamics from catchment to global scale》Salles, T., Husson, L., Rey, P., Mallard, C., Zahirovic, S., Boggiani, B.H., Coltice, N., and Arnould, M., 2023, Hundred million years of landscape dynamics from catchment to global scale: Science, v. 379, p. 918–923, doi:10.1126/science.add2541.",
  },
  {
    id: "COGdata95Ma",
    layerName: "goSPL modelling results COG data95Ma",
    method: "tiff",
    url: "https://data-for-ee.oss-cn-hongkong.aliyuncs.com/DataTrans-Earth-Explorer-CogTiff/dataset/COGdata95Ma.tif",
    desc: "This work reproduces the paper published in Science 《Hundred million years of landscape dynamics from catchment to global scale》Salles, T., Husson, L., Rey, P., Mallard, C., Zahirovic, S., Boggiani, B.H., Coltice, N., and Arnould, M., 2023, Hundred million years of landscape dynamics from catchment to global scale: Science, v. 379, p. 918–923, doi:10.1126/science.add2541.",
  },
  {
    id: "COGdata90Ma",
    layerName: "goSPL modelling results COG data90Ma",
    method: "tiff",
    url: "https://data-for-ee.oss-cn-hongkong.aliyuncs.com/DataTrans-Earth-Explorer-CogTiff/dataset/COGdata90Ma.tif",
    desc: "This work reproduces the paper published in Science 《Hundred million years of landscape dynamics from catchment to global scale》Salles, T., Husson, L., Rey, P., Mallard, C., Zahirovic, S., Boggiani, B.H., Coltice, N., and Arnould, M., 2023, Hundred million years of landscape dynamics from catchment to global scale: Science, v. 379, p. 918–923, doi:10.1126/science.add2541.",
  },
  {
    id: "COGdata85Ma",
    layerName: "goSPL modelling results COG data85Ma",
    method: "tiff",
    url: "https://data-for-ee.oss-cn-hongkong.aliyuncs.com/DataTrans-Earth-Explorer-CogTiff/dataset/COGdata85Ma.tif",
    desc: "This work reproduces the paper published in Science 《Hundred million years of landscape dynamics from catchment to global scale》Salles, T., Husson, L., Rey, P., Mallard, C., Zahirovic, S., Boggiani, B.H., Coltice, N., and Arnould, M., 2023, Hundred million years of landscape dynamics from catchment to global scale: Science, v. 379, p. 918–923, doi:10.1126/science.add2541.",
  },
  {
    id: "COGdata80Ma",
    layerName: "goSPL modelling results COG data80Ma",
    method: "tiff",
    url: "https://data-for-ee.oss-cn-hongkong.aliyuncs.com/DataTrans-Earth-Explorer-CogTiff/dataset/COGdata80Ma.tif",
    desc: "This work reproduces the paper published in Science 《Hundred million years of landscape dynamics from catchment to global scale》Salles, T., Husson, L., Rey, P., Mallard, C., Zahirovic, S., Boggiani, B.H., Coltice, N., and Arnould, M., 2023, Hundred million years of landscape dynamics from catchment to global scale: Science, v. 379, p. 918–923, doi:10.1126/science.add2541.",
  },
  {
    id: "COGdata75Ma",
    layerName: "goSPL modelling results COG data75Ma",
    method: "tiff",
    url: "https://data-for-ee.oss-cn-hongkong.aliyuncs.com/DataTrans-Earth-Explorer-CogTiff/dataset/COGdata75Ma.tif",
    desc: "This work reproduces the paper published in Science 《Hundred million years of landscape dynamics from catchment to global scale》Salles, T., Husson, L., Rey, P., Mallard, C., Zahirovic, S., Boggiani, B.H., Coltice, N., and Arnould, M., 2023, Hundred million years of landscape dynamics from catchment to global scale: Science, v. 379, p. 918–923, doi:10.1126/science.add2541.",
  },
  {
    id: "COGdata70Ma",
    layerName: "goSPL modelling results COG data70Ma",
    method: "tiff",
    url: "https://data-for-ee.oss-cn-hongkong.aliyuncs.com/DataTrans-Earth-Explorer-CogTiff/dataset/COGdata70Ma.tif",
    desc: "This work reproduces the paper published in Science 《Hundred million years of landscape dynamics from catchment to global scale》Salles, T., Husson, L., Rey, P., Mallard, C., Zahirovic, S., Boggiani, B.H., Coltice, N., and Arnould, M., 2023, Hundred million years of landscape dynamics from catchment to global scale: Science, v. 379, p. 918–923, doi:10.1126/science.add2541.",
  },

  {
    id: "IDW_modified",
    layerName: "Interpolation Result Repair Map_IDW",
    url: "https://data-for-ee.oss-cn-hongkong.aliyuncs.com/DataTrans-Earth-Explorer-CogTiff/loessPlateau/COGIDW_modified.tif",
    method: "tiff",
    desc: "The objective of this case is to use geographic interpolation methods based on DEM and bedrock surface data to rebuild the underlying paleotopography in loess regions, and to study the inheritance of modern topography. This case provides an inspiration for paleotopography reconstruction by combining digital elevation models and geological maps. The result is also an important basis for exploring the evolutionary processes of the Loess Plateau.",
  },
  {
    id: "IDW_Soil",
    layerName: "Loess Deposition_IDW",
    url: "https://data-for-ee.oss-cn-hongkong.aliyuncs.com/DataTrans-Earth-Explorer-CogTiff/loessPlateau/COGIDW_Soil.tif",
    method: "tiff",
    desc: "The objective of this case is to use geographic interpolation methods based on DEM and bedrock surface data to rebuild the underlying paleotopography in loess regions, and to study the inheritance of modern topography. This case provides an inspiration for paleotopography reconstruction by combining digital elevation models and geological maps. The result is also an important basis for exploring the evolutionary processes of the Loess Plateau.",
  },
  {
    id: "Kriging_modified",
    layerName: "Interpolation Result Repair Map_Kriging",
    url: "https://data-for-ee.oss-cn-hongkong.aliyuncs.com/DataTrans-Earth-Explorer-CogTiff/loessPlateau/GOCKriging_modified.tif",
    method: "tiff",
    desc: "The objective of this case is to use geographic interpolation methods based on DEM and bedrock surface data to rebuild the underlying paleotopography in loess regions, and to study the inheritance of modern topography. This case provides an inspiration for paleotopography reconstruction by combining digital elevation models and geological maps. The result is also an important basis for exploring the evolutionary processes of the Loess Plateau.",
  },
  {
    id: "Kriging_Soil",
    layerName: "Loess Deposition_Kriging",
    url: "https://data-for-ee.oss-cn-hongkong.aliyuncs.com/DataTrans-Earth-Explorer-CogTiff/loessPlateau/COGKriging_Soil.tif",
    method: "tiff",
    desc: "The objective of this case is to use geographic interpolation methods based on DEM and bedrock surface data to rebuild the underlying paleotopography in loess regions, and to study the inheritance of modern topography. This case provides an inspiration for paleotopography reconstruction by combining digital elevation models and geological maps. The result is also an important basis for exploring the evolutionary processes of the Loess Plateau.",
  },
  {
    id: "NN_modified",
    layerName: "Interpolation Result Repair Map_NN",
    url: "https://data-for-ee.oss-cn-hongkong.aliyuncs.com/DataTrans-Earth-Explorer-CogTiff/loessPlateau/COGNN_modified.tif",
    method: "tiff",
    desc: "The objective of this case is to use geographic interpolation methods based on DEM and bedrock surface data to rebuild the underlying paleotopography in loess regions, and to study the inheritance of modern topography. This case provides an inspiration for paleotopography reconstruction by combining digital elevation models and geological maps. The result is also an important basis for exploring the evolutionary processes of the Loess Plateau.",
  },
  {
    id: "NN_Soil",
    layerName: "Loess Deposition_NN",
    url: "https://data-for-ee.oss-cn-hongkong.aliyuncs.com/DataTrans-Earth-Explorer-CogTiff/loessPlateau/COGNN_Soil.tif",
    method: "tiff",
    desc: "The objective of this case is to use geographic interpolation methods based on DEM and bedrock surface data to rebuild the underlying paleotopography in loess regions, and to study the inheritance of modern topography. This case provides an inspiration for paleotopography reconstruction by combining digital elevation models and geological maps. The result is also an important basis for exploring the evolutionary processes of the Loess Plateau.",
  },
  {
    id: "Tin_modified",
    layerName: "Interpolation Result Repair Map_Tin",
    url: "https://data-for-ee.oss-cn-hongkong.aliyuncs.com/DataTrans-Earth-Explorer-CogTiff/loessPlateau/COGTin_modified.tif",
    method: "tiff",
    desc: "The objective of this case is to use geographic interpolation methods based on DEM and bedrock surface data to rebuild the underlying paleotopography in loess regions, and to study the inheritance of modern topography. This case provides an inspiration for paleotopography reconstruction by combining digital elevation models and geological maps. The result is also an important basis for exploring the evolutionary processes of the Loess Plateau.",
  },
  {
    id: "Tin_Soil",
    layerName: "Loess Deposition_Tin",
    url: "https://data-for-ee.oss-cn-hongkong.aliyuncs.com/DataTrans-Earth-Explorer-CogTiff/loessPlateau/COGTin_Soil.tif",
    method: "tiff",
    desc: "The objective of this case is to use geographic interpolation methods based on DEM and bedrock surface data to rebuild the underlying paleotopography in loess regions, and to study the inheritance of modern topography. This case provides an inspiration for paleotopography reconstruction by combining digital elevation models and geological maps. The result is also an important basis for exploring the evolutionary processes of the Loess Plateau.",
  },

  {
    id: "GlobalBasalt1",
    layerName: "Global Basalt Lithogeochemical Database-1",
    url: "https://data-for-ee.oss-cn-hongkong.aliyuncs.com/DataTrans-Earth-Explorer-GeoJson/%E5%BC%A0%E6%8C%AF%E6%9D%B0%E5%B2%A9%E7%9F%B3%E5%9C%88%E5%8E%9A%E5%BA%A6%E6%BC%94%E5%8C%96%E6%A1%88%E4%BE%8B%E6%95%B0%E6%8D%AE/Global%20Basalt%20Lithogeochemical%20Database-1.geojson",
    method: "geojson",
    desc: "The lithosphere, as the outermost solid layer of our planet, preserves a progressively more fragmentary record of geological events and processes from Earth's history the further back in time one looks. Thus, the evolution of lithospheric thickness and its cascading impacts on Earth’s tectonic system are presently unknown. Herein, we track the lithospheric thickness history using machine learning based on lithogeochemical big data of basalt. Our results demonstrate that four dramatic lithospheric thinning events occurred during the Paleoarchean, early Paleoproterozoic, Neoproterozoic, and Phanerozoic with intermediate thickening scenarios. These events respectively correspond to supercontinent breakup and assembly periods. Causality investigation further indicates that crustal metamorphic and deformation styles are the feedback of lithospheric thickness. Cross-correlation between lithospheric thickness and metamorphic thermal gradients record the transition from intra-oceanic subduction systems to continental margin plus intra-oceanic in the Paleoarchean and Mesoarchean, and a progressive emergence of large thick continents that allow supercontinent growth, which promoted assembly of the first supercontinent during the Neoarchean.",
  },
  {
    id: "GlobalBasalt2",
    layerName: "Global Basalt Lithogeochemical Database-2",
    url: "https://data-for-ee.oss-cn-hongkong.aliyuncs.com/DataTrans-Earth-Explorer-GeoJson/%E5%BC%A0%E6%8C%AF%E6%9D%B0%E5%B2%A9%E7%9F%B3%E5%9C%88%E5%8E%9A%E5%BA%A6%E6%BC%94%E5%8C%96%E6%A1%88%E4%BE%8B%E6%95%B0%E6%8D%AE/Global%20Basalt%20Lithogeochemical%20Database-2.geojson",
    method: "geojson",
    desc: "The lithosphere, as the outermost solid layer of our planet, preserves a progressively more fragmentary record of geological events and processes from Earth's history the further back in time one looks. Thus, the evolution of lithospheric thickness and its cascading impacts on Earth’s tectonic system are presently unknown. Herein, we track the lithospheric thickness history using machine learning based on lithogeochemical big data of basalt. Our results demonstrate that four dramatic lithospheric thinning events occurred during the Paleoarchean, early Paleoproterozoic, Neoproterozoic, and Phanerozoic with intermediate thickening scenarios. These events respectively correspond to supercontinent breakup and assembly periods. Causality investigation further indicates that crustal metamorphic and deformation styles are the feedback of lithospheric thickness. Cross-correlation between lithospheric thickness and metamorphic thermal gradients record the transition from intra-oceanic subduction systems to continental margin plus intra-oceanic in the Paleoarchean and Mesoarchean, and a progressive emergence of large thick continents that allow supercontinent growth, which promoted assembly of the first supercontinent during the Neoarchean.",
  },
  {
    id: "NeogeneMetamorphic",
    layerName: "Neogene Metamorphic Thermal Gradient",
    url: "https://data-for-ee.oss-cn-hongkong.aliyuncs.com/DataTrans-Earth-Explorer-GeoJson/%E5%BC%A0%E6%8C%AF%E6%9D%B0%E5%B2%A9%E7%9F%B3%E5%9C%88%E5%8E%9A%E5%BA%A6%E6%BC%94%E5%8C%96%E6%A1%88%E4%BE%8B%E6%95%B0%E6%8D%AE/Neogene%20Metamorphic%20Thermal%20Gradient.geojson",
    method: "geojson",
    desc: "The lithosphere, as the outermost solid layer of our planet, preserves a progressively more fragmentary record of geological events and processes from Earth's history the further back in time one looks. Thus, the evolution of lithospheric thickness and its cascading impacts on Earth’s tectonic system are presently unknown. Herein, we track the lithospheric thickness history using machine learning based on lithogeochemical big data of basalt. Our results demonstrate that four dramatic lithospheric thinning events occurred during the Paleoarchean, early Paleoproterozoic, Neoproterozoic, and Phanerozoic with intermediate thickening scenarios. These events respectively correspond to supercontinent breakup and assembly periods. Causality investigation further indicates that crustal metamorphic and deformation styles are the feedback of lithospheric thickness. Cross-correlation between lithospheric thickness and metamorphic thermal gradients record the transition from intra-oceanic subduction systems to continental margin plus intra-oceanic in the Paleoarchean and Mesoarchean, and a progressive emergence of large thick continents that allow supercontinent growth, which promoted assembly of the first supercontinent during the Neoarchean.",
  },
  {
    id: "age_co2_plot_data_selected",
    layerName: "Cenozoic paleo-CO2 data",
    url: "/case/age_co2_plot_data_selected.geojson",
    method: "geojson",
    desc: "The CenCO2PIP Consortium,Towards a Cenozoic History of Atmospheric CO2, Science 382, eadi5177, doi: 10.1126/science.adi5177 (2023).",
    renderOptions: {
      type: "value",
      config: {
        "circle-stroke-color": {
          r: 255,
          g: 255,
          b: 255,
          a: 1,
        },
        "circle-stroke-width": 1,
        opacity: 1,
        "label-type": "vector",
        custom: [
          {
            label: "Phytoplankton",
            value: "rgb(125, 27, 16)",
          },
          {
            label: "Boron Proxies",
            value: "rgb(190, 90, 36)",
          },
          {
            label: "Stomatal Frequencies",
            value: "rgb(201, 145, 51)",
          },
          {
            label: "Leaf Gas Exchange",
            value: "rgb(83, 141, 40)",
          },
          {
            label: "Liverworts",
            value: "rgb(56, 130, 144)",
          },
          {
            label: "C3 Plants",
            value: "rgb(56, 21, 87)",
          },
          {
            label: "Paleosols",
            value: "rgb(107, 47, 161)",
          },
          {
            label: "Nahcolite",
            value: "rgb(183, 129, 74)",
          },
        ],
        "label-size": 10,
        field: "proxy",
        color: [
          "rgb(125, 27, 16)",
          "rgb(190, 90, 36)",
          "rgb(201, 145, 51)",
          "rgb(83, 141, 40)",
          "rgb(56, 130, 144)",
          "rgb(56, 21, 87)",
          "rgb(107, 47, 161)",
          "rgb(183, 129, 74)",
        ],
        "fill-type": "multi",
      },
    },
  },
];

export const caseList = [
  {
    id: "corrected_coastlines",
    title: "Corrected coastlines",
    myddeUrl:
      "https://mydde.deep-time.org/org-portal/MyDDE/project/656fe88503cb8cf68cdbdc98",
    subjectId: 999,
    cover: "/Correctedcoastlinescover.webp",
  },
  {
    id: "coastlines_before_corrected",
    title: "Coastlines before corrected",
    myddeUrl:
      "https://mydde.deep-time.org/org-portal/MyDDE/project/656fe88503cb8cf68cdbdc98",
    subjectId: 999,
    cover: "/Coastlinesbeforecorrectedcover.webp",
  },

  {
    id: "waterfluxes",
    title: "water fluxes",
    myddeUrl:
      "https://mydde.deep-time.org/org-portal/MyDDE/project/65a8ecf2aa024cfb07802255",
    subjectId: 888,
  },
  {
    id: "sedimentfluxes",
    title: "sediment fluxes",
    myddeUrl:
      "https://mydde.deep-time.org/org-portal/MyDDE/project/65a8ecf2aa024cfb07802255",
    subjectId: 888,
  },
  {
    id: "COGdata65Ma",
    title: "goSPL modelling results COG data65Ma",
    myddeUrl:
      "https://mydde.deep-time.org/org-portal/MyDDE/project/65a8ecf2aa024cfb07802255",
    subjectId: 888,
    geologicAge: 65,
  },
  {
    id: "COGdata60Ma",
    title: "goSPL modelling results COG data60Ma",
    myddeUrl:
      "https://mydde.deep-time.org/org-portal/MyDDE/project/65a8ecf2aa024cfb07802255",
    subjectId: 888,
    geologicAge: 60,
  },
  {
    id: "COGdata100Ma",
    title: "goSPL modelling results COG data100Ma",
    myddeUrl:
      "https://mydde.deep-time.org/org-portal/MyDDE/project/65a8ecf2aa024cfb07802255",
    subjectId: 888,
    geologicAge: 100,
  },
  {
    id: "COGdata95Ma",
    title: "goSPL modelling results COG data95Ma",
    myddeUrl:
      "https://mydde.deep-time.org/org-portal/MyDDE/project/65a8ecf2aa024cfb07802255",
    subjectId: 888,
    geologicAge: 95,
  },
  {
    id: "COGdata90Ma",
    title: "goSPL modelling results COG data90Ma",
    myddeUrl:
      "https://mydde.deep-time.org/org-portal/MyDDE/project/65a8ecf2aa024cfb07802255",
    subjectId: 888,
    geologicAge: 90,
  },
  {
    id: "COGdata85Ma",
    title: "goSPL modelling results COG data85Ma",
    myddeUrl:
      "https://mydde.deep-time.org/org-portal/MyDDE/project/65a8ecf2aa024cfb07802255",
    subjectId: 888,
    geologicAge: 85,
  },
  {
    id: "COGdata80Ma",
    title: "goSPL modelling results COG data80Ma",
    myddeUrl:
      "https://mydde.deep-time.org/org-portal/MyDDE/project/65a8ecf2aa024cfb07802255",
    subjectId: 888,
    geologicAge: 80,
  },
  {
    id: "COGdata75Ma",
    title: "goSPL modelling results COG data75Ma",
    myddeUrl:
      "https://mydde.deep-time.org/org-portal/MyDDE/project/65a8ecf2aa024cfb07802255",
    subjectId: 888,
    geologicAge: 75,
  },
  {
    id: "COGdata70Ma",
    title: "goSPL modelling results COG data70Ma",
    myddeUrl:
      "https://mydde.deep-time.org/org-portal/MyDDE/project/65a8ecf2aa024cfb07802255",
    subjectId: 888,
    geologicAge: 70,
  },

  {
    id: "IDW_modified",
    title: "Interpolation Result Repair Map_IDW",
    myddeUrl:
      "https://mydde.deep-time.org/org-portal/MyDDE/project/65732448ce48256c7492e6b4",
    subjectId: 777,
  },
  {
    id: "IDW_Soil",
    title: "Loess Deposition_IDW",
    myddeUrl:
      "https://mydde.deep-time.org/org-portal/MyDDE/project/65732448ce48256c7492e6b4",
    subjectId: 777,
  },
  {
    id: "Kriging_modified",
    title: "Interpolation Result Repair Map_Kriging",
    myddeUrl:
      "https://mydde.deep-time.org/org-portal/MyDDE/project/65732448ce48256c7492e6b4",
    subjectId: 777,
  },
  {
    id: "Kriging_Soil",
    title: "Loess Deposition_Kriging",
    myddeUrl:
      "https://mydde.deep-time.org/org-portal/MyDDE/project/65732448ce48256c7492e6b4",
    subjectId: 777,
  },
  {
    id: "NN_modified",
    title: "Interpolation Result Repair Map_NN",
    myddeUrl:
      "https://mydde.deep-time.org/org-portal/MyDDE/project/65732448ce48256c7492e6b4",
    subjectId: 777,
  },
  {
    id: "NN_Soil",
    title: "Loess Deposition_NN",
    myddeUrl:
      "https://mydde.deep-time.org/org-portal/MyDDE/project/65732448ce48256c7492e6b4",
    subjectId: 777,
  },
  {
    id: "Tin_modified",
    title: "Interpolation Result Repair Map_Tin",
    myddeUrl:
      "https://mydde.deep-time.org/org-portal/MyDDE/project/65732448ce48256c7492e6b4",
    subjectId: 777,
  },
  {
    id: "Tin_Soil",
    title: "Loess Deposition_Tin",
    myddeUrl:
      "https://mydde.deep-time.org/org-portal/MyDDE/project/65732448ce48256c7492e6b4",
    subjectId: 777,
  },

  {
    id: "GlobalBasalt1",
    title: "Global Basalt Lithogeochemical Database-1",
    myddeUrl: "",
    subjectId: 666,
  },
  {
    id: "GlobalBasalt2",
    title: "Global Basalt Lithogeochemical Database-2",
    myddeUrl: "",
    subjectId: 666,
  },
  {
    id: "NeogeneMetamorphic",
    title: "Neogene Metamorphic Thermal Gradient",
    myddeUrl: "",
    subjectId: 666,
  },
  {
    id: "age_co2_plot_data_selected",
    title: "Cenozoic paleo-CO2 data",
    myddeUrl: "",
    subjectId: 555,
  },
];

export const caseDataSetList = [
  {
    id: "goSPLmodellingresultsXXma",
    title: "goSPL modelling results",
    myddeUrl:
      "https://mydde.deep-time.org/org-portal/MyDDE/project/65a8ecf2aa024cfb07802255",
    subjectId: 888,
    children: [
      {
        id: "COGdata65Ma",
        layerName: "COGdata65Ma",
        url: "https://data-for-ee.oss-cn-hongkong.aliyuncs.com/DataTrans-Earth-Explorer-CogTiff/dataset/COGdata65Ma.tif",
        method: "tiff",
        geologicAge: 65,
      },
      {
        id: "COGdata60Ma",
        layerName: "COGdata60Ma",
        url: "https://data-for-ee.oss-cn-hongkong.aliyuncs.com/DataTrans-Earth-Explorer-CogTiff/dataset/COGdata60Ma.tif",
        method: "tiff",
        geologicAge: 60,
      },
      {
        id: "COGdata100Ma",
        layerName: "COGdata100Ma",
        url: "https://data-for-ee.oss-cn-hongkong.aliyuncs.com/DataTrans-Earth-Explorer-CogTiff/dataset/COGdata100Ma.tif",
        method: "tiff",
        geologicAge: 100,
      },
      {
        id: "COGdata95Ma",
        layerName: "COGdata95Ma",
        url: "https://data-for-ee.oss-cn-hongkong.aliyuncs.com/DataTrans-Earth-Explorer-CogTiff/dataset/COGdata95Ma.tif",
        method: "tiff",
        geologicAge: 95,
      },
      {
        id: "COGdata90Ma",
        layerName: "COGdata90Ma",
        url: "https://data-for-ee.oss-cn-hongkong.aliyuncs.com/DataTrans-Earth-Explorer-CogTiff/dataset/COGdata90Ma.tif",
        method: "tiff",
        geologicAge: 90,
      },
      {
        id: "COGdata85Ma",
        layerName: "COGdata85Ma",
        url: "https://data-for-ee.oss-cn-hongkong.aliyuncs.com/DataTrans-Earth-Explorer-CogTiff/dataset/COGdata85Ma.tif",
        method: "tiff",
        geologicAge: 85,
      },
      {
        id: "COGdata80Ma",
        layerName: "COGdata80Ma",
        url: "https://data-for-ee.oss-cn-hongkong.aliyuncs.com/DataTrans-Earth-Explorer-CogTiff/dataset/COGdata80Ma.tif",
        method: "tiff",
        geologicAge: 80,
      },
      {
        id: "COGdata75Ma",
        layerName: "COGdata75Ma",
        url: "https://data-for-ee.oss-cn-hongkong.aliyuncs.com/DataTrans-Earth-Explorer-CogTiff/dataset/COGdata75Ma.tif",
        method: "tiff",
        geologicAge: 75,
      },
      {
        id: "COGdata70Ma",
        layerName: "COGdata70Ma",
        url: "https://data-for-ee.oss-cn-hongkong.aliyuncs.com/DataTrans-Earth-Explorer-CogTiff/dataset/COGdata70Ma.tif",
        method: "tiff",
        geologicAge: 70,
      },
    ],
  },
];

export const caseDatasetDetail = [
  {
    id: "goSPLmodellingresultsXXma",
    title: "goSPL modelling results",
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

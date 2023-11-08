import { generateUUID } from "@/utils/dde-earth";

import { PaleoclimateLayers, PaleogeographyLayers } from "./layers";

export const PaleoclimateDataSet: API.DataSet = {
  id: generateUUID(),
  name: "Hu et al. (2021) paleo-precipitation modeling",
  tags: "Paleogeography Platform, Li & Hu (2022), Paleoprecipitation,  paleoclimate modeling, Phanerozoic",
  desc: "Here we perform 55 snapshot simulations for the past 540 million years, with a 10-million-year interval, using the Community Earth System Model version 1.2.2 (CESM1.2.2). The climate simulation dataset includes global distributions of monthly surface temperatures and precipitation, with a nominal 1° horizontal resolution of 0.9375° × 1.25° in latitude and longitude. This open access climate dataset is useful for multidisciplinary research, such as paleoclimate, geology, geochemistry, and paleontology.",
  subjects: ["Paleoclimate"],
  layers: PaleoclimateLayers,
  geologicAge: [0, 540],
};
export const PaleogeographyDataSet: API.DataSet = {
  id: generateUUID(),
  name: "Paleogeographic maps by Scotese & Wright (2018) 0.1*0.1",
  tags: "Paleogeography,Paleogeographic maps,Scotese & Wright",
  desc: "A series of paleogeographic maps ranging from 750 Ma to present",
  subjects: ["Paleogeography"],
  layers: PaleogeographyLayers,
  geologicAge: [0, 540],
};

export const dataSets: API.DataSet[] = [
  PaleoclimateDataSet,
  PaleogeographyDataSet,
];

import { Cartesian3, Color } from "cesium";
import { nanoid } from "nanoid";

interface PaleoItem {
  FeatureType: string;
  FeatureID: string;
  PlateID: string;
  ValidTime: ValidTime;
  Polygon: Polygon[];
}

interface Polygon {
  PosList: PosList[];
}

interface PosList {
  Latitude: number;
  Longitude: number;
}

interface ValidTime {
  Begin: number;
  End: number;
}

export interface PaleoData {
  id: string;
  featureId: string;
  plateId: string;
  lonlats: number[][];
  positions: Cartesian3[];
  time: {
    begine: number;
    end: number;
  };
  color: Color;
}

export async function getPaleoData() {
  const res: Record<string, PaleoData[]> = {};
  const colors: Record<string, Color> = {};
  const polygons: PaleoItem[] = await (
    await fetch("./geo/PresentDay_StaticPlatePolygons_Matthews++.json")
  ).json();
  polygons.map((item) => {
    if (!res[item.PlateID]) {
      res[item.PlateID] = [];
      colors[item.PlateID] = Color.fromRandom({
        alpha: 1,
      });
    }
    res[item.PlateID].push({
      id: nanoid(),
      featureId: item.FeatureID,
      plateId: item.PlateID,
      positions: item.Polygon[0].PosList.map((pos) =>
        Cartesian3.fromDegrees(pos.Longitude, pos.Latitude),
      ),
      lonlats: item.Polygon[0].PosList.map((pos) => [
        pos.Longitude,
        pos.Latitude,
      ]),
      time: {
        begine: item.ValidTime.Begin,
        end: item.ValidTime.End,
      },
      color: colors[item.PlateID],
    });
  });
  return res;
}

let data: PaleoData[];
export async function getPaleoDataFlatten() {
  if (data) return data;

  const paleoData = await getPaleoData();
  const res: PaleoData[] = [];
  Object.values(paleoData).map((item) => res.push(...item));
  data = res;
  return res;
}

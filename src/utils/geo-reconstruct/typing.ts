import type { Cartesian3, Color } from "cesium";

export interface PaleoItem {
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

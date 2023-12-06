import type { Cartesian3, Color } from "cesium";

export interface PaleoItem {
  /** 要素类型，scotese */
  FeatureType: string;
  /** 要素ID */
  FeatureID: string;
  /** 板块ID */
  PlateID: string;
  /** 要素存活时间 */
  ValidTime: ValidTime;
  /** 板块的polygon信息 */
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

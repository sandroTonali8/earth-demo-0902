declare namespace API {
  export type LayerMethod =
    | "tiff"
    | "wms"
    | "tms"
    | "wmts"
    | "geojson"
    | "primitiveGeojson";

  export interface Layer {
    id: string;
    layerName: string;
    desc?: string;
    method: LayerMethod;
    url: string;
    tags?: string;
    geologicAge?: number;
    subjects?: string[];
    image?: string | null;
    renderOptions?: any;
    srs?: string;
    minimumLevel?: number;
    maximumLevel?: number;
  }

  export interface DataSet {
    id: string;
    name: string;
    desc: string;
    tags: string;
    geologicAge: number[];
    subjects?: string[];
    image?: string | null;
    layers: Layer[];
    method: LayerMethod;
    thumbnailUrl?: string;
  }
}

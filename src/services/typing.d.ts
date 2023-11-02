declare namespace API {
  export type LayerMethod = "tiff" | "wms" | "tms";

  export interface Layer {
    id: string;
    layerName: string;
    desc: string;
    method: LayerMethod;
    url: string;
    tags: string;
    geologicAge: number;
    subjects?: string[];
    image?: string | null;
    renderOptions?: any;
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
  }
}

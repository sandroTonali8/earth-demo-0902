declare namespace API {
  export type LayerMethod = "tiff" | "wms" | "tms";

  export interface Layer {
    name: string;
    desc: string;
    method: LayerMethod;
    url: string;
    tags: string;
    geologicAge: number;
    subjects?: string[];
    image: string | null;
  }
}

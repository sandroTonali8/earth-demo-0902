declare namespace API {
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

  type StatisticParams = {
    columnName?: string;
    segNum?: number;
    hasSet?: boolean;
    hasMinMax?: boolean;
    maxLen?: number;
  };

  type StatisticResult = {
    total: number;
    sections: number[]; // 自然分段结果
    values: (number | string)[]; // 值
    min: number;
    max: number;
  };
  type GetAtomOrSetData = {
    spatial?: any;
    base?: string;
    top?: string;
    keywords?: string;
    subjectId: number;
  };
  type GetAtomOrSetParams = {
    pageSize?: number;
    pageNum?: number;
    orderByColumn?: string;
    isAsc?: string;
  };
}

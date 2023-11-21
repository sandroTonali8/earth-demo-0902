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
  type DataListLiType = {
    id: number;
    outid: string;
    author: number;
    authorName: string;
    authorAvatar: string;
    cover: string;
    title: string;
    desc: string;
    subjects: string;
    subjectNameList: string[];
    tags: string;
    tagNameList: string[];
    privilege: number;
    userId: number;
    userName: string;
    type: number;
    publishTime: string;
    views: number;
    collectNum: number;
    forkNum: number;
    shareNum: number;
    commentNum: number;
    collected: number;
    forked: number;
    sort: number;
    createDate: string;
    updateDate: string;
    official: number;
    ext: Record<string, any>;
  };
}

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

  type DataAtomPayload = {
    apiDefine?: string;
    baseInfo: {
      associatedResource: string;
      associatedResourceUrl: string;
      authorMail: string;
      authorName: string;
      authorizationType: string;
      baseInfoStatus: number;
      browseGraph: string;
      coordinateReferenceSystem: string;
      credence: string;
      dataAddress: string;
      dataNodeIdList?: any;
      dataNodeIds?: any;
      dataNodes?: any;
      dataSource: number;
      description?: string;
      discipline?: any;
      elevation: string;
      extend1?: any;
      extend2?: any;
      geologicAge: string;
      geologicTime: string;
      geologicalBase: string;
      geologicalTop: string;
      gtsVersion: string;
      intellectualGraph: null;
      intellectualProp: null;
      license: null;
      maxX: string;
      maxY: string;
      minX: string;
      minY: string;
      name: string;
      requestUrl: string;
      resolution: string;
      source: string;
      spatialInfoStatus: number;
      status: number;
      subjectIds: string;
      subjects: any;
      tagIds: string;
      tags: any;
      temporalInfoStatus: number;
      type: string;
      version: string;
    };
    register: {
      connectInfoDatabase?: [];
      connectInfoStorage?: [];
      connectorDescription?: string;
      connectorName?: string;
      connectorType?: string;
      description?: string;
      doi?: string;
      endpoint: string;
      fileSize?: string;
      fileType?: string;
      gisProtocol?: string;
      linkType?: string;
      mapHeaders?: string;
      mapOtherParameters?: string;
      mapProtocol: Method;
      mapQueryParameters?: string;
      mapThumbnail?: string;
      path?: string;
      records?: string;
      serviceType?: string;
      storageFilePath: string;
      storageType: string;
      subDataType?: string;
      tableName?: string;
      tls: string;
      type: string;
      url: string;
    };
    tableColumnList?: [];
  };

  type DataAtomDetailType = {
    author: number;
    authorAvatar: string;
    authorName: string;
    changeDate: string;
    children: [];
    childrenTotal: number;
    collectNum: number;
    collected: number;
    commentNum: number;
    cover: string;
    createDate: string;
    desc: string;
    eeData: string;
    forkNum: number;
    forked: number;
    id: number;
    linkResourceId: string;
    official: number;
    outid: string;
    payload: DataAtomPayload;
    privilege: number;
    publishTime: string;
    shareNum: number;
    sort: number;
    subjectNameList: [];
    subjects: string;
    tagNameList: [];
    tags: string;
    title: string;
    type: number;
    updateDate: string;
    userId: number;
    userName: string;
    views: number;
  };
}

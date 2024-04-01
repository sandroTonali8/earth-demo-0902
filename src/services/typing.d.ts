declare namespace API {
  type Template<T> = {
    code: number;
    data: T;
    msg: string;
  };

  export interface DataSet {
    id: string;
    name: string;
    desc: string;
    tags: string;
    subjects?: string[];
    image?: string | null;
    layers: Layer[];
    thumbnailUrl?: string;
    method: string;
    originLayers?: Layer[];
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
    myddeUrl?: string;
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
      mapOtherParameters: string;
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
    children: any[];
    childrenTotal: number;
    collectNum: number;
    collected: number;
    commentNum: number;
    cover: string;
    createDate: string;
    desc: string;
    ext: {
      childrenTotal: any;
      children: any[];
      eeData: string;
      boundary: string | null;
      legend: string | null;
      linkResourceId: string | null;
    };
    forkNum: number;
    forked: number;
    id: number;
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

  type DataSetDetailType = DataAtomDetailType & {
    ext: {
      children: any[];
      childrenTotal: number;
    };
  };

  type CaseAtomReturnType = {
    data: {
      rows: any[];
      total: number;
      code: number;
    };
  };

  type ProfileMapItem = {
    /** 采样的下标 */
    index: number;
    /** 经度 */
    lon: number;
    /** 纬度 */
    lat: number;
    /** 海拔 */
    altitude: number | null;
    /** 地貌 */
    landform: string;
    /** 岩性, 1:500万地质图 */
    lithology: string;
    /** 磁力 */
    magnetism: number | null;
    /** 地壳厚度 */
    crustal: number | null;
    /** 重力 */
    gravity: number | null;
  };

  type LegendItem = {
    type: string;
    color: string;
  };

  type ProfileMapResult = {
    total: number;
    list: ProfileMapItem[];
    legend: {
      /** 地貌图例 */
      landform: LegendItem[];
      /** 岩性, 1:500万地质图图例 */
      lithology: LegendItem[];
    };
  };

  interface ProfileMap {
    points: number[][];
    source: {
      bouguer_gravity: string;
      /** 重力的cogtif链接 */
      isostatic_gravity: string;
      /** 磁力 */
      magnetism: string;
      /** 地壳的cogtif链接 */
      crustal: string;
      /** gebco 的cogtiff链接 */
      altitude: string;
    };
    legend: {
      /** 地貌图例 */
      landform?: LegendItem[];
      /** 岩性, 1:500万地质图图例 */
      lithology?: LegendItem[];
    };
    list: {
      index: number;
      lon: number;
      lat: number;
      landform: string;
      lithology: string;
    }[];
  }

  type BuildProjectParams = {
    id?: string;
    name: string;
    desc: string;
    thumbnail?: string;
    content?: string;
    privilege: boolean;
    tags: string[];
  };

  type ProjectConfig = BuildProjectParams & {
    id: number;
    userId: number;
    username: string;
    tagNames: string[];
    createDate: string;
  };

  type QueryProjectParams = {
    pageNum?: number;
    pageSize?: number;
  };

  type QueryProjectBody = {
    keyword?: any;
    tagNames?: any[];
    allUserFlag?: boolean;
    allPublicFlag?: boolean;
  };

  type QueryProjectResult = {
    total: number;
    rows: ProjectConfig[];
    code: number;
    msg: string;
  };
}

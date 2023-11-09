declare namespace API {
  type LayerMethod =
    | "COG"
    | "WMS"
    | "WMTS"
    | "ARCGIS"
    | "TMS"
    | "TDT"
    | "AMAP"
    | "GEOJSON"
    | "TDTILES"
    | "NC"
    | "PBF";
  type LayerType = "VECTOR" | "TMS" | "TDTILES" | "NC" | "RASTER";

  type LayerStandard =
    | "WMTS"
    | "TMS"
    | "WMS"
    | "COG_TIF"
    | "TILES_3D"
    | "PIC"
    | "KML";
  type LayerFormat =
    | "MAPBOX_VECTOR_TILE"
    | "UTFGRID"
    | "PNG"
    | "JPEG"
    | "GEOJSON"
    | "TOPOJSON"
    | "GIF"
    | "b3dm"
    | "i3dm"
    | "pnts"
    | "cmpt"
    | "KML";

  type LayerInfo = {
    type?: LayerType | null;
    method?: LayerMethod | null;
    standard: LayerStandard | null;
    format: LayerFormat | null;
    customLegend?: any;
    renderOptions?: any;
    url: string;
    sourceLayer: string;
    imageURL?: string | null;
    srs?: string;
    proLegends?: string[] | null;
    tmsLegend?: {
      type: "polygon" | "line" | "point";
      color: string;
      name: string;
    }[];
    geoJsonType?: "point" | "line" | "polygon" | null;
    // nc专用
    fields?: {
      // fields默认为 { lon: 'lon', lat: 'lat', U: 'U', V: 'V'}
      lon?: string;
      lat?: string;
      U?: string;
      V?: string;
    } | null;
    valueRange?: {
      // valueRange默认为{ min: -100, max: 100},即UV纬度值的范围
      min?: number;
      max?: number;
    } | null;
    offset?: {
      // 经纬度偏移值,默认为{ lon: 0, lat: 0, lev: 0 };
      lon?: number;
      lat?: number;
      lev?: number;
    } | null;
  };

  type Layer = {
    id: number;
    uid: string;
    name: string;
    userId: string;
    privilege: string;
    isOfficial: 0 | 1;
    layerServiceInfo: LayerInfo;
    boundaryWKT: null;
    atomId: number;
    atomUid: string;
    createTime: number;
    updateTime: number;
  };

  type LayerListQueryParams = {
    page?: number;
    pageSize?: number;
  };

  type PublicLayerListQueryParams = {
    official?: 0 | 1 | 2; // 0代表私人用户的，1代表官方认可的，2代表全部显示（即私人+官方）, 默认为2
  } & LayerListQueryParams;

  type Template<T> = {
    code: number;
    message: string;
    data: T;
  };

  type LayerList = {
    total: number;
    list: Layer[];
  };

  type Atom = {
    filePath: string | null;
    id: string;
    uid: string;
    name: string;
    dataType: string;
    atomType: "LAYER_SERVICE" | "JDBC" | "HTTP";
    userId: string;
    discipline: string;
    privilege: string | null;
    status: string | null;
    isOfficial: 0 | 1;
    browseGraph: string | null;
    description: string;
    keyword: string | null;
    taskId?: string | null;
    boundaryWKT: string | null;
    coordinateReference?: string | null;
    projection?: string | null;
    owner: string | null;
    fields: {
      type: string;
      simpleType?: "NUMBER" | "STRING" | "GEOMETRY" | "USER_DEFINED";
      layered: boolean;
      fieldName: string;
    }[];
    space: {
      coordinateSystem: string;
      type?: string;
      resolution: string;
      elevation?: string;
      extent: {
        minX: number;
        maxX: number;
        minY: number;
        maxY: number;
      };
      geoIdentifier?: string;
    } | null;
    temporal: {
      geologicTime: string | null;
      geologicAge: string | null;
      base: number;
      top: number;
      gtsVersion: string | null;
    } | null;
    fields: {
      type: string | null;
      fieldName: string | null;
      description: string | null;
    }[];
    intellectualProp?: string | null;
    intellectualGraph?: string | null;
    license?: string | null;
    createTime: number;
    updateTime: number;
    layerServiceInfo: LayerInfo;
  };

  type AtomListQueryParams = {
    page?: number;
    pageSize?: number;
    spatialWkt?: string | null;
    keyword?: string;
    top?: number; // 查询数据年代时间上限
    base?: number; // 查询数据年代时间下限
    status?: "SETTING" | "HEALTHY" | "UNHEALTHY" | "LAYERED";
    startTimestamp?: string | null;
    endTimestamp?: string | null;
  };

  type PublicAtomListQueryParams = {
    official?: 0 | 1 | 2; // 0代表私人用户的，1代表官方认可的，2代表全部显示（即私人+官方）, 默认为2
  } & AtomListQueryParams;

  type AtomList = {
    total: number;
    list: Atom[];
  };

  type Dataset = {
    id: number;
    uid: string;
    name: string;
    type: string;
    userId: string;
    privilege: string;
    isOfficial: number;
    browseGraph: string;
    keyword: string;
    author: {
      metaDataStandardName: string;
      metaDataIdentifier: string;
      createTimestamp: number;
      authorName: string;
      authorEmail: string;
      responsible: string;
      responsibleRegion: string;
      responsibleEmail: string;
      announcement: string;
      dataProtectionPeriod: string;
      license: string;
    };
    description: {
      title: string;
      alias: string;
      edition: string;
      language: string;
      encoding: string;
      keyword: string;
      abstractInfo: string;
      topicCategory: string;
      additionalDoc: string;
      lineage: string;
      source: string;
      date: null;
      dataUrl: null;
    };
    temporal: {
      geologicTime: string;
      geologicAge: string;
      base: number;
      top: number;
      gtsVersion: string;
    };
    space: {
      type: null;
      resolution: string;
      elevation: null;
      extent: {
        minX: number;
        maxX: number;
        minY: number;
        maxY: number;
      };
      geoIdentifier: null;
    };
    boundaryWKT: string;
    coordinateReference: null;
    projection: null;
    service: {
      type: string;
      doi: string;
      accessPrivilege: string;
      usePrivilege: string;
      associatedResource: string;
      associatedResMeta: string;
      coupledResource: string;
      distributionFormat: null;
      onlineResource: null;
      associatedPaperDOI: null;
    };
    createTime: number;
    updateTime: number;
  };

  type DatasetListQueryParams = {
    page?: number;
    pageSize?: number;
    spatialWkt?: string | null;
    top?: number; // 查询数据年代时间上限
    base?: number; // 查询数据年代时间下限
    keyword?: string;
    startTimestamp?: string | null;
    endTimestamp?: string | null;
  };

  type PublicDatasetListQueryParams = {
    official?: 0 | 1 | 2; // 0代表私人用户的，1代表官方认可的，2代表全部显示（即私人+官方）, 默认为2
  } & DatasetListQueryParams;

  type DatasetList = {
    total: number;
    list: Dataset[];
  };

  type JdbcSpatialQueryParams = {
    id?: number;
    uid: string;
    wkt?: string;
    page?: number;
    pageSize?: number;
    hasStatistics: boolean; // 是否返回统计信息， 默认为false
    cols?: string[];
    segNum?: number; // 自然分段数目
    hasSet?: boolean; // default true
    hasMinMax?: boolean; // default true
    maxLen?: number; // default 10
    condition?: string;
  };

  type AttributeList = {
    total: number;
    avgs: number[];
    medians: number[];
    modes: number[];
    list: Record<string, any>[];
    sections: number[]; // 自然分段结果
    values: (number | string)[][]; // 值
    min: number[];
    max: number[];
  };

  type InterestParams = {
    keyword: string;
    type: "DATAATOM" | "DATASET";
    page?: number;
    pageSize?: number;
  };

  type InterestList = {
    total: number;
    list: (Dataset | Atom)[];
  };

  type AddInterestItemParams = {
    type: "DATAATOM" | "DATASET";
    interestUid?: string;
    interestId?: number;
  };

  type ProjectInterestParams = {
    type: "workflow" | "toolV2" | "MAPPROJECT";
    page?: number;
    pageSize?: number;
  };

  type ProjectInterestList = {
    total: number;
    list: API.ProjectConfig[];
  };

  type AddProjectInterestItemParams = {
    type: "workflow" | "toolV2" | "MAPPROJECT";
    interestUid?: string;
    interestId?: number;
  };

  type AtomTableInfo = {
    tableName: string;
    columnName: string;
    ordinaryPosition: number;
    isNullable: string;
    dataType: string;
    simpleDataType: "string" | "number";
    isUpdatable: string;
  }[];

  type GetCogTifValueParams = {
    atomUid: string;
    coord: string;
  };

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
}

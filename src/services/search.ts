import request from "@/utils/request";

import { caseDetailList, caseList } from "./mock/cases";
import { dataSets } from "./mock/dataSets";
import { layers } from "./mock/layers";

import type { Layer } from "@/typings/layer";

export async function getDataAtom(params: {
  keyword: string;
  subject: string;
  geologicAge?: [number, number];
  page?: number;
  pageSize?: number;
}): Promise<{
  list: Layer.Layer[];
  total: number;
}> {
  const { keyword, subject, geologicAge, page = 1, pageSize = 10 } = params;

  // 进行筛选操作
  const filteredData = layers.filter((layer) => {
    const {
      desc,
      layerName: name,
      tags,
      subjects,
      geologicAge: layerGeologicAge,
    } = layer;
    const keywordRegex = new RegExp(keyword, "i");

    // 根据关键字筛选 desc、name 和 tags 字段
    const keywordMatch =
      keywordRegex.test(desc ?? "") ||
      keywordRegex.test(name) ||
      keywordRegex.test(tags ?? "");

    // 根据 subject 筛选
    const subjectMatch = subjects?.includes(subject);

    // 根据 geologicAge 筛选
    const geologicAgeMatch =
      geologicAge && layerGeologicAge
        ? layerGeologicAge >= geologicAge[0] &&
          layerGeologicAge <= geologicAge[1]
        : true;

    return keywordMatch && subjectMatch && geologicAgeMatch;
  });

  // 计算总数和分页数据
  const total = filteredData.length;
  const start = (page - 1) * pageSize;
  const end = start + pageSize;
  const paginatedData = filteredData.slice(start, end);

  return {
    list: paginatedData,
    total: total,
  };
}

export async function getDataSet(params: {
  keyword: string;
  subject: string;
  geologicAge?: [number, number];
  page?: number;
  pageSize?: number;
}): Promise<{
  list: API.DataSet[];
  total: number;
}> {
  const { keyword, subject, geologicAge, page = 1, pageSize = 10 } = params;

  // 进行筛选操作
  const filteredData = dataSets.filter((dataset) => {
    const {
      desc,
      name,
      tags,
      subjects,
      geologicAge: datasetGeologicAge,
    } = dataset;
    const keywordRegex = new RegExp(keyword, "i");

    // 根据关键字筛选 desc、name 和 tags 字段
    const keywordMatch =
      keywordRegex.test(desc) ||
      keywordRegex.test(name) ||
      keywordRegex.test(tags);

    // 根据 subject 筛选
    const subjectMatch = subjects?.includes(subject);

    // 根据 geologicAge 筛选
    const geologicAgeMatch =
      geologicAge && datasetGeologicAge
        ? !(
            datasetGeologicAge[0] > geologicAge[1] &&
            datasetGeologicAge[1] < geologicAge[0]
          )
        : true;

    return keywordMatch && subjectMatch && geologicAgeMatch;
  });

  // 计算总数和分页数据
  const total = filteredData.length;
  const start = (page - 1) * pageSize;
  const end = start + pageSize;
  const paginatedData = filteredData.slice(start, end);

  return {
    list: paginatedData,
    total: total,
  };
}

export async function getGeologicalList() {
  const list = await fetch(
    "http://dev.deeptime-engine.com/v1.0/api/data-central/dataset/17c5680a-ce7d-4d27-a01c-dec4de01ebcd/atoms?layered=1&pageSize=1000",
  )
    .then((res) => res.json())
    .then((res) => res.data.list);
  const res = list.map((item: any) => ({
    name: item.name,
    geologicAge: +item.temporal.geologicAge,
    desc: item.description,
    method: "tiff",
    url: `http://47.98.238.104/oss/cog/GDL/${item.temporal.geologicAge}_.tiff`,
    tags: item.keyword,
    image: item.browseGraph,
    subjects: ["Paleogeography"],
  }));
  return res;
}

export function getSubjectMessages() {
  const messages: Record<string, number> = {};
  layers.map((item) => {
    item.subjects?.map((subject) => {
      if (!messages[subject]) {
        messages[subject] = 0;
      }
      messages[subject]++;
    });
  });
  return messages;
}

export const getSubjectNumbers = (params: Record<string, any> = {}) => {
  request.defaults.timeout = 20000;
  return request({
    method: "POST",
    url: "http://8.218.63.141:8087/config/subject/dataAtomStat",
    data: params,
  });
};

export const getDataAtoms = (
  params: API.GetAtomOrSetParams,
  data: API.GetAtomOrSetData,
) => {
  return request({
    method: "POST",
    url: "http://8.218.63.141:8087/dataAtom/list/public",
    params,
    data,
  });
};

export const getDataSets = (
  params: API.GetAtomOrSetParams,
  data: API.GetAtomOrSetData,
) => {
  return request({
    method: "POST",
    url: "http://8.218.63.141:8087/dataAtom/dataset/list/public",
    params,
    data,
  });
};

export const getCaseData = (
  params: API.GetAtomOrSetParams,
  paramData: API.GetAtomOrSetData,
) => {
  const rows = caseList.filter((item) =>
    item.title.includes(paramData?.keywords ?? ""),
  );
  return new Promise((resolve, reject) => {
    resolve({
      data: {
        rows,
        total: rows.length,
        code: 200,
      },
    });
  });
};

export const getCaseDetail = (id: string) => {
  return new Promise((resolve, reject) => {
    resolve(caseDetailList.find((item) => item.id === id));
  });
};

export const getDataSetDetail = (
  resId: number,
  params: { pageSize: number; pageNum: number } = {
    pageSize: 1000,
    pageNum: 1,
  },
) => {
  return request({
    method: "GET",
    url: `http://8.218.63.141:8087/dataAtom/dataset/detail/${resId}`,
    params,
  });
};

export const getAtomDetail = (resId: number) => {
  return request({
    method: "GET",
    url: `http://8.218.63.141:8087/resource/detail/${resId}`,
  });
};

export const batchAtomDetail = (idList: number[]) => {
  return request({
    method: "POST",
    url: `http://8.218.63.141:8087/dataAtom/batch/detail`,
    data: {
      idList,
    },
  });
};

import { preHandleDataSet } from "@/utils/preHandleLayer";
import request from "@/utils/request";

import {
  caseDataSetList,
  caseDatasetDetail,
  caseDetailList,
  caseList,
} from "./mock/cases";

export const getSubjectNumbers = (params: Record<string, any> = {}) => {
  request.defaults.timeout = 20000;
  return request({
    method: "POST",
    url: "/platform-open/config/subject/dataAtomStat",
    data: params,
  });
};

export const getDataAtoms = (
  params: API.GetAtomOrSetParams,
  data: API.GetAtomOrSetData,
) => {
  return request({
    method: "POST",
    url: "/platform-open/dataAtom/list/public",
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
    url: "/platform-open/dataAtom/dataset/list/public",
    params,
    data,
  });
};

export const getCaseData = (
  params: API.GetAtomOrSetParams,
  paramData: API.GetAtomOrSetData,
): Promise<API.CaseAtomReturnType> => {
  const { pageSize = 10, pageNum = 1 } = params;
  let rows: any[] = [];
  if (paramData?.keywords) {
    rows = caseList.filter((item) =>
      item.title.includes(paramData?.keywords ?? ""),
    );
  } else {
    rows = caseList.filter((item) => item.subjectId === paramData?.subjectId);
  }
  // 计算总数和分页数据
  const total = rows.length;
  const start = (pageNum - 1) * pageSize;
  const end = start + pageSize;
  const paginatedData = rows.slice(start, end);

  return new Promise((resolve, reject) => {
    resolve({
      data: {
        rows: paginatedData,
        total,
        code: 200,
      },
    });
  });
};

export const getCasSetData = (
  params: API.GetAtomOrSetParams,
  paramData: API.GetAtomOrSetData,
): Promise<API.CaseAtomReturnType> => {
  let rows: any[] = [];
  if (paramData?.keywords) {
    rows = caseDataSetList.filter((item) =>
      item.title.includes(paramData?.keywords ?? ""),
    );
  } else {
    rows = caseDataSetList.filter(
      (item) => item.subjectId === paramData?.subjectId,
    );
  }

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

export const getCaseDatasetDetail = (id: string) => {
  return new Promise((resolve, reject) => {
    resolve(caseDatasetDetail.find((item) => item.id === id));
  });
};

export const getDataSetDetail = (
  resId: number,
  params: { pageSize: number; pageNum: number } = {
    pageSize: 1000,
    pageNum: 1,
  },
): Promise<{ data: { data: API.DataSetDetailType } }> => {
  return request({
    method: "GET",
    url: `/platform-open/dataAtom/dataset/detail/${resId}`,
    params,
  });
};

export const getAtomDetail = (
  resId: number | string,
): Promise<{ data: { data: API.DataAtomDetailType } }> => {
  return request({
    method: "GET",
    url: `/platform-open/resource/detail/${resId}`,
  });
};

export const batchAtomDetail = (idList: number[]) => {
  return request({
    method: "POST",
    url: `/platform-open/dataAtom/batch/detail`,
    data: {
      idList,
    },
  });
};

export async function getDatasetById(id: number) {
  const detail = (await getDataSetDetail(id).then((res) => res.data)).data;
  const ids = detail.ext.children.map((item) => item.id);
  const idsData = await batchAtomDetail(ids);
  const layers = preHandleDataSet(idsData.data.data);
  const setData: API.DataSet = {
    id: "" + detail.id,
    name: detail.title,
    desc: detail.desc,
    tags: detail.tags,
    method: layers[0].method,
    layers,
  };

  return setData;
}

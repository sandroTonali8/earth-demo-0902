import request from "@/utils/request";

import { caseDetailList, caseList } from "./mock/cases";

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
): Promise<{ data: { data: API.DataSetDetailType } }> => {
  return request({
    method: "GET",
    url: `/platform-open/dataAtom/dataset/detail/${resId}`,
    params,
  });
};

export const getAtomDetail = (
  resId: number,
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

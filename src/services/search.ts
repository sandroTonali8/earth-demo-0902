import request from "@/utils/request";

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

export const getDataSetDetail = (
  resId: number,
  params: { pageSize: number; pageNum: number } = {
    pageSize: 1000,
    pageNum: 1,
  },
) => {
  return request({
    method: "GET",
    url: `/platform-open/dataAtom/dataset/detail/${resId}`,
    params,
  });
};

export const getAtomDetail = (resId: number) => {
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

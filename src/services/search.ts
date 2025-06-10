import { preHandleDataSet } from "@/utils/preHandleLayer";
import request from "@/utils/request";

import {
  caseDataSetList,
  caseDatasetDetail,
  caseDetailList,
  caseList,
} from "./mock/cases";

import type { Layer } from "@/typings/layer";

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
  const { base, top, keywords = "" } = paramData;
  const rows: any[] = caseList.filter((item) => {
    const { title: name } = item;
    const keywordRegex = new RegExp(keywords, "i");
    const keywordMatch = keywordRegex.test(name);
    const subjectIdMatch = item.subjectId === paramData?.subjectId;
    const geologicAgeMatch =
      item?.geologicAge && (Number(base) || Number(top))
        ? item.geologicAge >= Number(top) && item.geologicAge <= Number(base)
        : true;
    return keywordMatch && subjectIdMatch && geologicAgeMatch;
  });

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

export const getCasSetData = async (
  params: API.GetAtomOrSetParams,
  paramData: API.GetAtomOrSetData,
): Promise<API.CaseAtomReturnType> => {
  const { pageSize = 10, pageNum = 1 } = params;
  const { base, top, keywords = "" } = paramData;
  const rows: any[] = caseDataSetList.filter((item) => {
    const { title: name } = item;
    const keywordRegex = new RegExp(keywords, "i");
    const keywordMatch = keywordRegex.test(name);
    const subjectIdMatch = item.subjectId === paramData?.subjectId;

    const geologicAgeMatch =
      Number(base) || Number(top)
        ? item.children.findIndex((child) => {
            return child?.geologicAge
              ? child.geologicAge >= Number(top) &&
                  child.geologicAge <= Number(base)
              : true;
          }) > -1
        : true;
    return keywordMatch && subjectIdMatch && geologicAgeMatch;
  });

  // 计算总数和分页数据
  const total = rows.length;
  const start = (pageNum - 1) * pageSize;
  const end = start + pageSize;
  const paginatedData = rows.slice(start, end);

  return new Promise((resolve, reject) => {
    resolve({
      data: {
        rows: paginatedData,
        total: total,
        code: 200,
      },
    });
  });
};

export const getCaseDetail = (id: string) => {
  return new Promise<Layer.Layer>((resolve, reject) => {
    resolve(caseDetailList.find((item) => item.id === id) as Layer.Layer);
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
  }).then((res) => {
    // 临时处理古降水单位：后续数据更新后需要删除！
    console.log(res);
    if (res.data?.data?.title?.includes("Modeling precipitation")) {
      res.data.data.ext.legend.tip = "Unit: mm/day";
    }
    return res;
  });
};

export const batchAtomDetail = (idList: number[]) => {
  return request({
    method: "POST",
    url: `/platform-open/dataAtom/batch/detail`,
    data: {
      idList,
    },
  }).then((res) => {
    if (res.data?.data) {
      // 临时处理古降水单位：后续数据更新后需要删除！
      res.data.data.forEach((item: any) => {
        if (item.title?.includes("Modeling precipitation")) {
          item.ext.legend.tip = "Unit: mm/day";
        }
      });
    }
    return res;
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

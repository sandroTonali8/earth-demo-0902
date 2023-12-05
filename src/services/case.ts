import { request } from "./http-client";

export async function getDataAtomByName(name: string) {
  const res = await request<{
    code: number;
    msg: number;
    rows: API.DataAtomDetailType[];
    total: number;
  }>({
    method: "post",
    url: "/platform-open/dataAtom/list/public",
    params: {
      pageSize: 100,
      pageNum: 1,
    },
    data: {
      keywords: name,
    },
  });

  return res.rows;
}

export async function getDataSetByName(name: string) {
  const res = await request<{
    code: number;
    msg: number;
    rows: API.DataSetDetailType[];
    total: number;
  }>({
    method: "post",
    url: "/platform-open/dataAtom/dataset/list/public",
    params: {
      pageSize: 100,
      pageNum: 1,
    },
    data: {
      keywords: name,
    },
  });

  return res.rows;
}

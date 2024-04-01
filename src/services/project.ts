import { Toast } from "@douyinfe/semi-ui";

import request from "@/utils/request";

/**
 * 创建或更新项目
 */
export async function buildOrUpdateProject(body: API.BuildProjectParams) {
  const res = await request<API.Template<{ projectId: string }>>(
    "/platform-open/project/save",
    {
      method: "POST",
      data: body,
    },
  );
  if (res.data.code !== 200) {
    Toast.error(res.data.msg);
    throw new Error(res.data.msg);
  }
  return res.data;
}

/**
 * 删除项目
 */
export async function deleteProject(id: string) {
  const res = await request<API.Template<string>>(
    "/platform-open/project/delete/" + id,
    {
      method: "POST",
    },
  );
  return res.data;
}

/**
 * 获取项目信息
 * @param id 项目id
 */
export async function getProject(id: string) {
  const res = await request<API.Template<API.ProjectConfig>>(
    "/platform-open/project/detail/" + id,
    {
      method: "GET",
    },
  );
  return res.data;
}

/**
 * 查询项目
 */
export async function queryProject(
  params: API.QueryProjectParams,
  data: API.QueryProjectBody,
) {
  const res = await request<API.QueryProjectResult>(
    "/platform-open/project/list",
    {
      method: "POST",
      params,
      data: {
        allUserFlag: true,
        ...data,
      },
    },
  );
  if (res.data.code !== 200) {
    Toast.error(res.data.msg);
    throw new Error(res.data.msg);
  }
  return res.data;
}

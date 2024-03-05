import request from "@/utils/request";

/** 获取当前的用户 GET /api/user */
export async function getCurrentUser(params?: Record<string, any>) {
  return request({
    method: "GET",
    url: "/platform-open/auth/info",
    params,
  });
}

import axios from "axios";

import { getToken } from "./chore";

// 创建axios实例
const request = axios.create({});

// 添加请求拦截器
request.interceptors.request.use(
  (config) => {
    // 在发送请求之前添加token到header中
    const token = getToken();
    if (token) {
      config.headers["Authorization"] = "Bearer " + token; //可以自定义header类型，看后端的需求
    }
    return config;
  },
  (error) => {
    // 对请求错误做些什么
    return Promise.reject(error);
  },
);

export default request;

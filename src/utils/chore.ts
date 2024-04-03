import { Base64 } from "js-base64";
import Cookies from "js-cookie";

export function getUrlShowData() {
  const type = new URLSearchParams(location.search).get("type") ?? "geojson";
  const dataUrl = new URLSearchParams(location.search).get("dataUrl");
  const id = new URLSearchParams(location.search).get("id");

  return (dataUrl && type) || (id && type)
    ? {
        type,
        dataUrl: dataUrl ?? undefined,
        id: id ?? undefined,
      }
    : null;
}

export function getLoginUrl() {
  const currentLocation = Base64.encode(
    JSON.stringify({ redirectUrl: window.location.href }),
  );
  //appcode hk: dde-portal Us: dde-us-portal
  const appCode = window.location.host.includes("us")
    ? "dde-us-portal"
    : "dde-portal";
  const targeUrl =
    import.meta.env.VITE_USEROONEID_URL +
    `?appCode=${appCode}&context=${currentLocation}`;
  return targeUrl;
}

export function getLoginOutUrl() {
  return import.meta.env.VITE_USERLOGINOUT_URL + window.location.origin;
}

/**
 * 获取token
 */
export const getToken = () => {
  const token =
    Cookies.get("portal-token") || localStorage.getItem("portal-token");
  return token;
};

const domain = document.domain;
const mainDomain = domain.split(".").slice(-2).join("."); // 不匹配特殊域名,如.com.cn

/**
 * 移除token
 */
export const removeToken = () => {
  Cookies.remove("portal-token", {
    domain: mainDomain,
    path: "/",
  });
  localStorage.removeItem("portal-token");
};

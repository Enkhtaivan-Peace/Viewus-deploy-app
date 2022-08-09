import axios, { AxiosInstance } from "axios";
import { config } from "config/config";
import { API_BASE, API_BASE2 } from "./api";

/**
 * axios 생성
 */
const Http: AxiosInstance = axios.create({
  baseURL: config.Url.BACKEND_URL + API_BASE,
  headers: {
    // enctype: "multipart/form-data",
    "Cache-Control": "no-cache",
    "Content-Type": "application/json",
    Accept: "application/hal+json",
  },
  paramsSerializer: function (paramObj) {
    const params = new URLSearchParams();
    for (const key in paramObj) {
      params.append(key, paramObj[key]);
    }

    return params.toString();
  },
});

/**
 * 서버에서 반환되는 JSON 값 설정
 */
export interface IRes<T> {
  code: number;
  content?: T;
  message: string;
}

export default Http;

/**
 * v2 연결
 */
export const Http2: AxiosInstance = axios.create({
  baseURL: config.Url.BACKEND_URL + API_BASE2,
  headers: {
    // enctype: "multipart/form-data",
    "Cache-Control": "no-cache",
    "Content-Type": "application/json",
    Accept: "application/hal+json",
  },
  paramsSerializer: function (paramObj) {
    const params = new URLSearchParams();
    for (const key in paramObj) {
      params.append(key, paramObj[key]);
    }

    return params.toString();
  },
});

/**
 * 이전 api 연결
 */
export const HttpR: AxiosInstance = axios.create({
  baseURL: config.Url.BACKEND_R_URL + API_BASE,
  headers: {
    // enctype: "multipart/form-data",
    "Cache-Control": "no-cache",
    "Content-Type": "application/json",
    Accept: "application/hal+json",
  },
  paramsSerializer: function (paramObj) {
    const params = new URLSearchParams();
    for (const key in paramObj) {
      params.append(key, paramObj[key]);
    }

    return params.toString();
  },
});

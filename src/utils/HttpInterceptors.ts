import Http from "commons/Http";

import { getLocal } from "../commons/storage/storageHook";
import { IAuth } from "../pages/login/store/authR";
import { CookieName } from "../store/storageVo";
import { getCookies } from "../commons/cookies/cookiesHook";

Http.interceptors.request.use(
  async axiosconfig => {
    const token = await getCookies(CookieName.AUTH);
    //  if (axiosconfig.headers && !!token) {
    //    axiosconfig.headers.Authorization = token;
    //  }
    axiosconfig.headers!["Authorization"] =
      "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MTgsInVzZXJfbm0iOiJwaGlsbEFuZGVyc29uIiwiZW1haWwiOiJwaGlsbEFuZGVyc29uQGdtYWlsLmNvbSIsImlhdCI6MTY2MDYyODYyOCwiZXhwIjoxNjYwNjM1ODI4fQ.kGFKqnYbkRrtVOfDkDugMPdnq9MTEeRs2PgJ125EUY8";
    return axiosconfig;
  },
  error => {
    return Promise.reject(error);
  }
);
Http.interceptors.response.use(async response => {
  const isAllowPath = ["/"].includes(location.pathname);
  if (response.data.code === 401 && !isAllowPath) {
    throw Error;
  }
  return response;
});

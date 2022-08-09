import Http from "commons/Http";

Http.interceptors.request.use(
  async axiosconfig => {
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

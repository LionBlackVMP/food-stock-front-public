// axiosInstance.ts
import axios from "axios";
import { BACKEND_URL } from "../../consts";
import { store } from "@/redux/store";
import { setLoginStatus } from "@/redux/slices/authSlice";

const axiosInstance = axios.create({
  baseURL: BACKEND_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

axiosInstance.interceptors.request.use(
  (config) => {
    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

axiosInstance.interceptors.response.use(
  (response) => {
    store.dispatch(setLoginStatus(true));
    return response;
  },
  (error) => {
    if (error.response && error.response.status === 403)
      window.location.href = "/dashboard";
    if (error.response && error.response.status === 401) {
      store.dispatch(setLoginStatus(false));
    }
    return Promise.reject(error);
  },
);

export default axiosInstance;

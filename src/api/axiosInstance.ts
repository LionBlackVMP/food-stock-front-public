// axiosInstance.ts
import axios from "axios";
import { BACKEND_URL } from "../../consts";
import { AppDispatch } from "@/redux/store";
import { setLoginStatus } from "@/redux/slices/authSlice";

const MAX_RETRIES = 3; // Максимальное количество попыток
const RETRY_DELAY = 2000; // Задержка перед повторной попыткой (в миллисекундах)
const axiosInstance = axios.create({
  baseURL: BACKEND_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const retryRequest = async (error: any, retries: number): Promise<any> => {
  if (retries <= 0) {
    return Promise.reject(error); // Если попыток не осталось, возвращаем ошибку
  }

  if (
    error.code === "ECONNABORTED" || // Таймаут
    (error.response &&
      error.response.status >= 500 &&
      error.response.status < 600) // Статус-коды 5xx
  ) {
    await delay(RETRY_DELAY); // Ждём перед повторной отправкой
    return axiosInstance(error.config); // Повторный запрос
  }

  return Promise.reject(error); // Если ошибка не подходит под условия, возвращаем её
};
export const setupInterceptors = (dispatch: AppDispatch) => {
  axiosInstance.interceptors.response.use(
    (response) => {
      dispatch(setLoginStatus(true));
      return response;
    },
    (error) => {
      if (error.response && error.response.status === 403)
        window.location.href = "/dashboard";
      if (error.response && error.response.status === 401) {
        dispatch(setLoginStatus(false));
      }
      // Логика для повторных попыток
      const config = error.config;
      if (!config._retryCount) {
        config._retryCount = 0; // Инициализация счётчика попыток
      }
      if (config._retryCount < MAX_RETRIES) {
        config._retryCount += 1; // Увеличиваем счётчик попыток
        return retryRequest(error, MAX_RETRIES - config._retryCount); // Повторная попытка
      }

      return Promise.reject(error); // Если превышено количество попыток, возвращаем ошибку
    },
  );
};

axiosInstance.interceptors.request.use(
  (config) => config,
  (error) => Promise.reject(error),
);

export default axiosInstance;

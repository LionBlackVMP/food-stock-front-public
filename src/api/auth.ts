import axiosInstance from "./axiosInstance"; // Импортируйте экземпляр axios
import { AxiosError } from "axios"; // Импортируем тип ошибки от Axios

export const getAuth = async () => {
  try {
    const response = await axiosInstance.get("auth");

    return response.data;
  } catch (error) {
    if (error instanceof AxiosError) {
      console.error(error);
      return error;
    }
    console.error(error);
    return null;
  }
};

export const changeTheme = async (theme: any) => {
  await axiosInstance.post(`color_mode`, { theme });
};

export const deleteTutorialAlert = async () => {
  await axiosInstance.post(`end_beginning`);
};

export const putOsState = async (os: any) => {
  await axiosInstance.put(`os`, null, {
    params: {
      state: os,
    },
  });
};

import axiosInstance from "./axiosInstance";
import { AxiosError } from "axios";
import { sleep } from "../../hooks/hooks";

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

export const changeTheme = async (theme: "dark" | "light") => {
  await sleep(200);

  const data = { theme };

  return { data, last_update: new Date().toISOString() };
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

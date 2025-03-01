import axiosInstance from "./axiosInstance";

export const getAuth = async () => {
  const response = await axiosInstance.get("auth");

  return response.data;
};

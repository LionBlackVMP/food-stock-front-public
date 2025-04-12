import axiosInstance from "./axiosInstance";

export const getUpcomingDeliveries = async (id: string) => {
  const response = await axiosInstance.get(`unit/${id}/alerts/list`);

  return response.data;
};

export const postAlert = async (
  unitId: string,
  id: number,
  button: any,
): Promise<void> => {
  await axiosInstance.post(`unit/${unitId}/alerts/action/${id}`, button);
};

export const deleteAlert = async (
  unitId: string,
  id: number,
): Promise<void> => {
  await axiosInstance.delete(`unit/${unitId}/alerts/${id}`);
};

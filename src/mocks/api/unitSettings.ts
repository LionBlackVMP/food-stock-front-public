import axiosInstance from "./axiosInstance";

export const getAvailableSuppliers = async (unitId: string) => {
  const response = await axiosInstance.get(
    `unit/${unitId}/available_suppliers`,
  );

  return response.data;
};

export const getUnitSettings = async (id: string) => {
  const response = await axiosInstance.get(`unit/${id}/settings`);

  return response.data;
};

export const putSettings = async (unitId: string, supplier: any) => {
  await axiosInstance.put(`unit/${unitId}/settings`, supplier);
};

export const createSupplier = async (unitId: string, supplier: any) => {
  await axiosInstance.post(`unit/${unitId}/supplier`, supplier);
};

export const deleteSuplier = async (unitId: string, id: number) => {
  const response = await axiosInstance.delete(`unit/${unitId}/supplier/${id}`);

  return response.data;
};

export const putSupplier = async (
  unitId: string,
  supplier: any,
  id: number,
) => {
  await axiosInstance.put(`unit/${unitId}/supplier/${id}`, supplier);
};

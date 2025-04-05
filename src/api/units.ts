import axiosInstance from "./axiosInstance";

export const getUnits = async () => {
  const response = await axiosInstance.get("units");

  return response.data;
};

export const getUnitContent = async (id: string) => {
  const response = await axiosInstance.get(`unit/${id}`);

  return response.data;
};

export const getOrderHelper = async (id: string) => {
  const response = await axiosInstance.get(`unit/${id}/accounting`);

  return response.data;
};

export const getStockOverview = async (id: string) => {
  const response = await axiosInstance.get(`unit/${id}/inventory_stocks`);

  return response.data;
};

export const getRevisions = async (id: string) => {
  const response = await axiosInstance.get(`unit/${id}/revisions`);

  return response.data;
};

export const getUnitSettings = async (id: string) => {
  const response = await axiosInstance.get(`unit/${id}/settings`);

  return response.data;
};

export const getAvailableSuppliers = async (unitId: string) => {
  const response = await axiosInstance.get(
    `unit/${unitId}/available_suppliers`,
  );

  return response.data;
};

export const deleteSuplier = async (unitId: string, id: number) => {
  const response = await axiosInstance.delete(`unit/${unitId}/supplier/${id}`);

  return response.data;
};

export const putSettings = async (unitId: string, supplier: any) => {
  await axiosInstance.put(`unit/${unitId}/settings`, supplier);
};

export const createSupplier = async (unitId: string, supplier: any) => {
  await axiosInstance.post(`unit/${unitId}/supplier`, supplier);
};

export const changeTheme = async (theme: any) => {
  await axiosInstance.post(`color_mode`, { theme });
};

export const deleteAlert = async (
  unitId: string,
  id: number,
): Promise<void> => {
  await axiosInstance.delete(`unit/${unitId}/alerts/${id}`);
};

export const postAlert = async (
  unitId: string,
  id: number,
  button: any,
): Promise<void> => {
  await axiosInstance.post(`unit/${unitId}/alerts/action/${id}`, button);
};

export const putSupplier = async (
  unitId: string,
  supplier: any,
  id: number,
) => {
  await axiosInstance.put(`unit/${unitId}/supplier/${id}`, supplier);
};

export const putExlcudeIngredient = async (
  unitId: string,
  ingredientId: string,
  excludeStatus: any,
) => {
  await axiosInstance.put(
    `unit/${unitId}/exclude_ingredient/${ingredientId}`,
    excludeStatus,
  );
};

export const getRecentArrivals = async (id: string) => {
  const response = await axiosInstance.get(`unit/${id}/last_incomes`);
  return response.data;
};

export const getInvoices = async (id: string, invoiceId: string) => {
  const response = await axiosInstance.get(`unit/${id}/last_incomes/invoice`, {
    params: {
      invoice_number: invoiceId,
    },
  });

  return response.data;
};

export const getNeighborSearch = async (id: string) => {
  const response = await axiosInstance.get(`unit/${id}/neighbours`);

  return response.data;
};

export const getclusterSearch = async (id: string) => {
  const response = await axiosInstance.get(`unit/${id}/chain`);

  return response.data;
};

export const getUpcomingDeliveries = async (id: string) => {
  const response = await axiosInstance.get(`unit/${id}/alerts/list`);
  console.log(response.data);
  return response.data;
};

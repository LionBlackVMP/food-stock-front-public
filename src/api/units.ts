import axiosInstance from "./axiosInstance";

export const getUnits = async () => {
  try {
    const response = await axiosInstance.get("units");
    return response.data;
  } catch (error) {
    console.log(error);
  }
};

export const getUnitContent = async (id: string) => {
  try {
    const response = await axiosInstance.get(`unit/${id}`);
    return response.data;
  } catch (error) {
    console.log(error);
  }
};

export const getOrderHelper = async (id: string) => {
  try {
    const response = await axiosInstance.get(`unit/${id}/accounting`);
    return response.data;
  } catch (error) {
    console.log(error);
  }
};

export const getStockOverview = async (id: string) => {
  try {
    const response = await axiosInstance.get(`unit/${id}/inventory_stocks`);
    return response.data;
  } catch (error) {
    console.log(error);
  }
};

export const getRevisions = async (id: string) => {
  try {
    const response = await axiosInstance.get(`unit/${id}/revisions`);
    return response.data;
  } catch (error) {
    console.log(error);
  }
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
  // сделать ретерн чтобы перезагружалась страница после сохзраненеия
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

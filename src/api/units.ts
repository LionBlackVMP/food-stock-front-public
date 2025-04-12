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

export const getRevisions = async (id: string) => {
  const response = await axiosInstance.get(`unit/${id}/revisions`);

  return response.data;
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

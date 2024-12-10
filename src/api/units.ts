import axiosInstance from './axiosInstance';

export const getUnits = async () => {
    try {
        const response = await axiosInstance.get('units');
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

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
        const response = await axiosInstance.get(`unit/${id}`); // динамически добавляем id в URL
        return response.data;
    } catch (error) {
        console.log(error);
    }
};

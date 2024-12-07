import axiosInstance from './axiosInstance'; // Импортируйте экземпляр axios

export const getUnits = async () => {
    try {
        const response = await axiosInstance.get('units');

        return response.data;
    } catch (error) {
        console.log('Ответ от сервера:', error);
    }
};

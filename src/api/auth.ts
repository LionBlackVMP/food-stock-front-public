import axiosInstance from './axiosInstance'; // Импортируйте экземпляр axios
import {AxiosError} from 'axios'; // Импортируем тип ошибки от Axios

export const getAuth = async () => {
    try {
        const response = await axiosInstance.get('auth');
        return response.data;
    } catch (error) {
        if (error instanceof AxiosError) {
            console.error('Ошибка при проверке авторизации:', error);
            return error;
        }
        console.error('Неизвестная ошибка:', error);
        return null; // Возвращаем null, если ошибка не AxiosError
    }
};

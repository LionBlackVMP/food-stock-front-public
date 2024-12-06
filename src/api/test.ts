import {BACKEND_URL} from '../../consts';
import {HttpClient} from './http-client';

const apiClient = new HttpClient({
    baseURL: BACKEND_URL, // Читаем значение из .env файла
});

export const fetchTest = async () => {
    try {
        const response = await apiClient.request({
            path: 'test', // Путь к эндпоинту
            method: 'GET', // Метод запроса
            format: 'json', // Формат ответа
            secure: false, // Если не требуется авторизация
        });

        console.log('Ответ от сервера:', response.data);
    } catch (error) {
        console.error('Ошибка при выполнении запроса:', error);
    }
};

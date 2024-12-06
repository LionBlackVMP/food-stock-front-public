import {defineConfig, loadEnv} from 'vite';
import react from '@vitejs/plugin-react';
import svgr from 'vite-plugin-svgr';
import {BACKEND_URL} from './consts';

export default defineConfig(({mode}) => {
    const env = loadEnv(mode, process.cwd(), ''); // Загрузить переменные из .env

    return {
        plugins: [svgr(), react()],
        server: {
            proxy: {
                [BACKEND_URL]: {
                    target: env.VITE_URL, // Используем VITE_URL для проксирования
                    changeOrigin: true, // Изменяет origin заголовка на целевой URL
                    secure: false, // Отключает проверку SSL, если используется самоподписанный сертификат
                },
            },
        },
        css: {
            preprocessorOptions: {
                scss: {
                    api: 'modern-compiler', // Или "modern"
                },
            },
        },
    };
});

import {defineConfig, loadEnv} from 'vite';
import {visualizer} from 'rollup-plugin-visualizer';
import react from '@vitejs/plugin-react';
import svgr from 'vite-plugin-svgr';
import {BACKEND_URL} from './consts';

export default defineConfig(({mode}) => {
    const env = loadEnv(mode, process.cwd(), ''); // Загрузить переменные из .env

    return {
        plugins: [
            svgr(),
            react(),
            visualizer({
                filename: './dist/stats.html',
                open: true,
            }),
        ],
        server: {
            proxy: {
                [BACKEND_URL]: {
                    target: env.VITE_URL, // Используем VITE_URL для проксирования
                    changeOrigin: true, // Изменяет origin заголовка на целевой URL
                    secure: false, // Отключает проверку SSL, если используется самоподписанный сертификат
                },
            },
        },
        build: {
            target: 'esnext', // Ускорение сборки для современных браузеров
            minify: 'terser', // Минификация с использованием Terser
            terserOptions: {
                compress: {
                    drop_console: true, // Удаляет console.log из сборки
                    drop_debugger: true, // Удаляет debugger из сборки
                },
            },
            rollupOptions: {
                output: {
                    manualChunks: {
                        // Разделяем крупные библиотеки на отдельные чанки
                        react: ['react', 'react-dom'],
                    },
                },
            },
            chunkSizeWarningLimit: 500, // Увеличиваем лимит предупреждения о размере чанков
        },
        css: {
            preprocessorOptions: {
                scss: {
                    api: 'modern-compiler', // Современный API
                },
            },
        },
        resolve: {
            alias: {
                '@': '/src', // Удобный алиас для импорта
            },
        },
        optimizeDeps: {
            include: ['react', 'react-dom'], // Предварительная оптимизация основных библиотек
        },
    };
});

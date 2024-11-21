import {Navigate, createBrowserRouter} from 'react-router-dom';

import {NotFound} from '../NotFound';
import App from '../../../../App';
import {Dashboard} from '../Dashboard';
import {Unit} from '../Unit';
import {UnitSettings} from '../Unit/UnitSettings';

const routes = [
    {
        path: '/',
        element: <App />,
        errorElement: <NotFound />,
        children: [
            {
                path: '/',
                element: <Navigate to="/dashboard" />,
            },
            {
                path: '/dashboard',
                element: <Dashboard />,
            },
            {
                path: '/unit',
                element: <Unit />,
            },
            {
                path: '/unit/unitsettings',
                element: <UnitSettings />,
            },
        ],
    },
];
export const Roots = createBrowserRouter(routes, {
    future: {
        v7_relativeSplatPath: true,
        v7_fetcherPersist: true,
        v7_normalizeFormMethod: true,
        v7_partialHydration: true,
        v7_skipActionErrorRevalidation: true,
    },
});

import {Navigate, createBrowserRouter} from 'react-router-dom';

import {NotFound} from '../NotFound';
import App from '../../../../App';
import {Dashboard} from '../Dashboard';
import {Unit} from '../Unit';

import {UnitSettings} from '../Unit/UnitSettings';

import {Login} from '../Auth/Login';
import {Auth} from '../Auth';
import {Region} from '../Auth/Region';
import {OrderHelper} from '../Unit/OrderHelper';
import {NeighborSearch} from '../Unit/NeighborSearch';
import {StockOverview} from '../Unit/StockOverview';
import {RecentArrivals} from '../Unit/RecentArrivals';

const auth = {
    path: '/auth',
    element: <Auth />,
    children: [
        {
            index: true, // Автоматически перенаправит на '/auth/region' если путь /auth пуст
            element: <Region />,
        },
        {
            path: 'login',
            element: <Login />,
        },
    ],
};
const routes = [
    {
        path: '/',
        element: <App />,
        errorElement: <NotFound />,
        children: [
            auth,
            {
                path: '',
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
            {
                path: '/unit/orderhelper',
                element: <OrderHelper />,
            },
            {
                path: '/unit/neighborsearch',
                element: <NeighborSearch />,
            },
            {
                path: '/unit/stockoverview',
                element: <StockOverview />,
            },
            {
                path: '/unit/recentarrivals',
                element: <RecentArrivals />,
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

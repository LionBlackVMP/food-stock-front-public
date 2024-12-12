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
import {ProtectedRoute} from '../../../ProtectedRoute';
import {Revisions} from '../Unit/Revisions';
import {Invoices} from '../Unit/Invoices';
import {Arrivals} from '../Unit/Arrivals';
import {UnitContent} from '../Unit/UnitContent';
const auth = {
    path: '/auth',
    element: <Auth />,
    children: [
        {
            index: true,
            element: <Region />,
        },
        {
            path: 'login',
            element: <Login />,
        },
    ],
};

const arrivals = {
    path: 'recentarrivals',
    element: <Arrivals />,
    children: [
        {
            index: true,
            element: <RecentArrivals />,
        },
        {
            path: ':invoiceId',
            element: <Invoices />,
        },
    ],
};

const unit = {
    path: '/unit/:id',
    element: <ProtectedRoute element={<Unit />} />,
    children: [
        {
            index: true,
            element: <UnitContent />,
        },
        {
            path: 'settings',
            element: <UnitSettings />,
        },
        {
            path: 'orderhelper',
            element: <OrderHelper />,
        },
        {
            path: 'neighborsearch',
            element: <NeighborSearch />,
        },
        {
            path: 'stockoverview',
            element: <StockOverview />,
        },

        {
            path: 'revisions',
            element: <Revisions />,
        },
        arrivals,
    ],
};

const routes = [
    {
        path: '/',
        element: <App />,
        errorElement: <NotFound />,
        children: [
            unit,
            auth,
            {
                path: '',
                element: <Navigate to="/dashboard" />,
            },
            {
                path: '/dashboard',
                element: <ProtectedRoute element={<Dashboard />} />,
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

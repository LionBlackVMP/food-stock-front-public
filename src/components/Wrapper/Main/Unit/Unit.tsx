import {FC} from 'react';
import {Outlet, useLocation} from 'react-router-dom';
import {UnitContent} from './UnitContent';

export const Unit: FC = () => {
    const location = useLocation();

    const isUnitPage = location.pathname === `/unit/${location.pathname.split('/')[2]}`;

    return <div>{isUnitPage ? <UnitContent /> : <Outlet />}</div>;
};

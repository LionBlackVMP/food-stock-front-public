import {configureStore} from '@reduxjs/toolkit';
import stockOverview from './slices/stockOverviewSlice';
import settings from './slices/unitSettingsSlice';
import orderHelper from './slices/orderHelperSlice';
import revisions from './slices/revisionsSlice';
import wrapper from './slices/wrapperSlice';
import units from './slices/dashboardSlice';
import unit from './slices/unitSlice';
import auth from './slices/authSlice';

export const store = configureStore({
    reducer: {settings, wrapper, units, unit, orderHelper, auth, stockOverview, revisions},
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

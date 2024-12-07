import {configureStore} from '@reduxjs/toolkit';
import unitSettings from './slices/unitSettingsSlice';
import wrapper from './slices/wrapperSlice';
import units from './slices/dashboardSlice';
import unit from './slices/unitSlice';
import orderHelper from './slices/orderHelperSlice';
import auth from './slices/authSlice';

export const store = configureStore({
    reducer: {unitSettings, wrapper, units, unit, orderHelper, auth},
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

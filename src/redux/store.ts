import {configureStore} from '@reduxjs/toolkit';
import unitSettings from './slices/unitSettingsSlice';
import wrapper from './slices/wrapperSlice';
import units from './slices/dashboardSlice';
import unit from './slices/unitSlice';

export const store = configureStore({
    reducer: {unitSettings, wrapper, units, unit},
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

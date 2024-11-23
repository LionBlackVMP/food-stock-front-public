import {configureStore} from '@reduxjs/toolkit';
import unitSettingsReducer from './slices/unitSettingsSlice';
export const store = configureStore({
    reducer: {unitSettings: unitSettingsReducer},
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

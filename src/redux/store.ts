import {configureStore} from '@reduxjs/toolkit';
import unitSettingsReducer from './slices/unitSettingsSlice';
import wrapperReducer from './slices/wrapperSlice';
export const store = configureStore({
    reducer: {unitSettings: unitSettingsReducer, wrapper: wrapperReducer},
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

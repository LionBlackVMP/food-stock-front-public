import {PayloadAction, createSlice} from '@reduxjs/toolkit';

export interface RowData {
    id?: boolean;
    name: string;
    time?: string;
}

interface UnitSettingsState {
    initialData: RowData[];
}

const initialState: UnitSettingsState = {
    initialData: [{name: 'Hello ghjjdsajsajddsjaa ', time: '3 дня'}, {name: 'World'}, {name: 'AV'}],
};

export const unitSettingsSlice = createSlice({
    name: 'unitSettings',
    initialState,
    reducers: {
        removeUnit: (state, action: PayloadAction<number>) => {
            state.initialData = state.initialData.filter((_, index) => index !== action.payload);
        },
        changeUnit: () => {},
    },
});

export const {removeUnit} = unitSettingsSlice.actions;

export default unitSettingsSlice.reducer;

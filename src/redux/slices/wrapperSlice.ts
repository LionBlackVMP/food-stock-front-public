import {PayloadAction, createSlice} from '@reduxjs/toolkit';

const DARK = 'dark';
const LIGHT = 'light';
const DEFAULT_THEME = DARK;

type WrapperState = {
    theme: 'dark' | 'light';
};

const initialState: WrapperState = {
    theme: DEFAULT_THEME,
};

export const wrapperSlice = createSlice({
    name: 'wrapper',
    initialState,
    reducers: {
        toggleTheme: (state) => {
            state.theme = state.theme === DARK ? LIGHT : DARK;
        },
        setTheme: (state, action: PayloadAction<'dark' | 'light'>) => {
            state.theme = action.payload;
        },
    },
});

export const {toggleTheme, setTheme} = wrapperSlice.actions;

export default wrapperSlice.reducer;

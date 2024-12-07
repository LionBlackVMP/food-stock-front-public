import {createAsyncThunk, createSlice} from '@reduxjs/toolkit';
import {getUnits} from '@/api/units';

interface Units {
    id: string;
    name: string;
    stops_count: string;
}

export const fetchUnits = createAsyncThunk('units/fetchUnits', async () => {
    const response = await getUnits();

    if (response.data) localStorage.setItem('units', JSON.stringify(response.data));

    return response.data;
});

interface UnitsState {
    data: Units[]; // Данные из API
    loading: boolean; // Статус загрузки
    error: string | null; // Сообщение об ошибке
}

const initialState: UnitsState = {
    data: [], // Пустой массив до загрузки
    loading: false,
    error: null,
};

const unitsSlice = createSlice({
    name: 'units',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchUnits.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchUnits.fulfilled, (state, action) => {
                state.loading = false;
                state.data = action.payload; // Обновляем данные
            })
            .addCase(fetchUnits.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message || 'Ошибка загрузки данных';
            });
    },
});

export default unitsSlice.reducer;

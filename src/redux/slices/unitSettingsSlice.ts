import {deleteSuplier, getUnitSettings} from './../../api/units';
import {PaginationState} from './tableSlice';

import {PayloadAction, createAsyncThunk, createSlice} from '@reduxjs/toolkit';

interface IncomeSchedule {
    day_id: number;
    end_time: string;
    start_time: string;
}

export interface Supplier {
    frequency_income: boolean;
    id: number;
    income_schedule: IncomeSchedule[];
    name: string;
    seconds_before_order: string;
    stock_name: string;
    supplier_id: string;
}

interface UnitSettingsData {
    contact_phone: string;
    revision_frequency: number;
    suppliers: Supplier[];
}

interface UnitSettings {
    data: UnitSettingsData;
    filteredData: Supplier[];
    loading: boolean;
    error: string | null;
    searchQuery: string;
    pagination: PaginationState;
    summ?: number;
}

export const fetchSetings = createAsyncThunk<UnitSettingsData, string>(
    'settings/fetchSetings',
    async (id: string) => {
        const response = await getUnitSettings(id);
        if (!response?.data) {
            throw new Error('Нет данных');
        }
        return response.data;
    },
);

export const deleteSuplierRow = createAsyncThunk<number, {unitId: string; id: number}>(
    'settings/deleteRow',
    async ({unitId, id}) => {
        await deleteSuplier(unitId, id); // Выполняем запрос на удаление
        return id; // Возвращаем id удаленного элемента
    },
);

const initialState: UnitSettings = {
    data: {
        contact_phone: '',
        revision_frequency: 0,
        suppliers: [],
    },
    filteredData: [],
    loading: false,
    error: null,
    searchQuery: '',
    pagination: {
        page: 1,
        pageSize: 16,
    },
};

const unitSettingsSlice = createSlice({
    name: 'settings',
    initialState,
    reducers: {
        setSearchQuery: (state, action: PayloadAction<string>) => {
            state.searchQuery = action.payload;
            state.filteredData = state.data.suppliers.filter((item) =>
                JSON.stringify(item).toLowerCase().includes(action.payload.toLowerCase()),
            );
        },
        setPagination: (state, action: PayloadAction<PaginationState>) => {
            state.pagination = action.payload;
        },
        setContactPhone: (state, action: PayloadAction<string>) => {
            state.data.contact_phone = action.payload;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchSetings.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchSetings.fulfilled, (state, action) => {
                state.loading = false;

                state.data = action.payload;
                state.filteredData = action.payload.suppliers;
            })
            .addCase(fetchSetings.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message || 'Ошибка загрузки данных';
            })
            .addCase(deleteSuplierRow.pending, (state) => {
                state.loading = true;
            })
            .addCase(deleteSuplierRow.fulfilled, (state, action) => {
                state.loading = false;
                state.data.suppliers = state.data.suppliers.filter(
                    (row) => row.id !== action.payload,
                );
                state.filteredData = state.filteredData.filter((row) => row.id !== action.payload);
            })
            .addCase(deleteSuplierRow.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message || 'Ошибка удаления данных';
            });
    },
});

// Экспортируем действия и редьюсер
export const {setSearchQuery, setPagination, setContactPhone} = unitSettingsSlice.actions;

export default unitSettingsSlice.reducer;

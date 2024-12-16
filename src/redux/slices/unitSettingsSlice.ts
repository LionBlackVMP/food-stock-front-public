import {deleteSuplier, getAvailableSuppliers, getUnitSettings} from './../../api/units';
import {PaginationState} from './commonTables/tableSlice';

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

interface Stock {
    id: number;
    name: string;
}

interface AvailableSupplier {
    id: string;
    name: string;
}

interface AvailableSuppliers {
    stocks: Stock[];
    suppliers: AvailableSupplier[];
}

interface GetUnitSettingsData {
    unitSettings: UnitSettingsData;
    availableSuppliers: AvailableSuppliers;
}

interface UnitSettings {
    data: UnitSettingsData;
    availableSuppliers: AvailableSuppliers;
    filteredData: Supplier[];
    loading: boolean;
    error: string | null;
    searchQuery: string;
    pagination: PaginationState;
    summ?: number;
}

export const fetchSetings = createAsyncThunk<GetUnitSettingsData, string>(
    'settings/fetchSetings',
    async (id: string) => {
        const [unitSettings, availableSuppliers] = await Promise.all([
            getUnitSettings(id),
            getAvailableSuppliers(id),
        ]);

        return {unitSettings: unitSettings.data, availableSuppliers: availableSuppliers.data};
    },
);

export const deleteSuplierRow = createAsyncThunk<number, {unitId: string; id: number}>(
    'settings/deleteRow',
    async ({unitId, id}) => {
        await deleteSuplier(unitId, id);
        return id;
    },
);

const initialState: UnitSettings = {
    data: {
        contact_phone: '',
        revision_frequency: 0,
        suppliers: [],
    },
    availableSuppliers: {
        suppliers: [],
        stocks: [],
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
                state.data = {
                    contact_phone: '',
                    revision_frequency: 0,
                    suppliers: [],
                };
                state.availableSuppliers = {
                    suppliers: [],
                    stocks: [],
                };
                state.filteredData = [];
                state.searchQuery = '';
                state.pagination = {
                    ...state.pagination,
                    page: 1,
                };
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchSetings.fulfilled, (state, action) => {
                state.loading = false;

                state.data = action.payload.unitSettings;
                state.filteredData = action.payload.unitSettings.suppliers;
                state.availableSuppliers = action.payload.availableSuppliers;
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

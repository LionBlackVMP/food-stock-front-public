import {PayloadAction, createAsyncThunk, createSlice} from '@reduxjs/toolkit';
import {getOrderHelper} from '@/api/units';

export interface OrderHelperData {
    days_until_balance_runs_out?: number;
    end_date?: string;
    is_stop: boolean;
    stock_name: string;
    supplier_name: string;
}

export const fetchOrderHelper = createAsyncThunk(
    'orderHelper/fetchOrderHelper',
    async (id: string) => {
        const response = await getOrderHelper(id);
        return response.data;
    },
);

interface PaginationState {
    page: number;
    pageSize: number;
}

interface OrderHelperState {
    data: OrderHelperData[]; // Исходные данные
    filteredData: OrderHelperData[]; // Отфильтрованные данные
    loading: boolean; // Флаг загрузки
    error: string | null; // Ошибки
    searchQuery: string; // Строка поиска
    pagination: PaginationState; // Параметры пагинации
    selectedRowIds: string[]; // Индексы выбранных строк
}

const initialState: OrderHelperState = {
    data: [],
    filteredData: [],
    loading: false,
    error: null,
    searchQuery: '',
    pagination: {
        page: 1,
        pageSize: 16,
    },
    selectedRowIds: [],
};

export const orderHelperSlice = createSlice({
    name: 'orderHelper',
    initialState,
    reducers: {
        setSearchQuery: (state, action: PayloadAction<string>) => {
            state.searchQuery = action.payload;
            state.filteredData = state.data.filter((item) =>
                item.supplier_name.toLowerCase().includes(action.payload.toLowerCase()),
            );
        },
        setPagination: (state, action: PayloadAction<PaginationState>) => {
            state.pagination = action.payload;
        },
        setSelectedRows: (state, action: PayloadAction<string[]>) => {
            state.selectedRowIds = action.payload;
        },
        deleteSelectedRows: (state) => {
            // Удаляем элементы по индексам
            state.data = state.data.filter(
                (_, index) => !state.selectedRowIds.includes(String(index)),
            );
            state.filteredData = state.filteredData.filter(
                (_, index) => !state.selectedRowIds.includes(String(index)),
            );
            state.selectedRowIds = [];
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchOrderHelper.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchOrderHelper.fulfilled, (state, action) => {
                state.loading = false;
                state.data = action.payload;
                state.filteredData = action.payload;
            })
            .addCase(fetchOrderHelper.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message || 'Ошибка загрузки данных';
            });
    },
});

export const {setSearchQuery, setPagination, setSelectedRows, deleteSelectedRows} =
    orderHelperSlice.actions;

export default orderHelperSlice.reducer;

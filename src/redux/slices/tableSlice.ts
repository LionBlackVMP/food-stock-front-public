import {PayloadAction, createAsyncThunk, createSlice} from '@reduxjs/toolkit';

interface PaginationState {
    page: number;
    pageSize: number;
}

// Асинхронный thunk для загрузки данных
export const fetchData = createAsyncThunk(
    'unified/fetchData',
    async (params: {id: string; apiFunction: (id: string) => Promise<{data: any}>}) => {
        const {id, apiFunction} = params;
        const response = await apiFunction(id);
        return response.data;
    },
);

export interface BaseState<T> {
    data: T[];
    filteredData: T[];
    loading: boolean;
    error: string | null;
    searchQuery: string;
    pagination: PaginationState;
    selectedRowIds: string[];
}

function createUnifiedSlice<T>(name: string) {
    const initialState: BaseState<T> = {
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

    const slice = createSlice({
        name,
        initialState,
        reducers: {
            setSearchQuery: (state, action: PayloadAction<string>) => {
                state.searchQuery = action.payload;
                state.filteredData = state.data.filter((item) =>
                    JSON.stringify(item).toLowerCase().includes(action.payload.toLowerCase()),
                );
            },
            setPagination: (state, action: PayloadAction<PaginationState>) => {
                state.pagination = action.payload;
            },
            setSelectedRows: (state, action: PayloadAction<string[]>) => {
                state.selectedRowIds = action.payload;
            },
            deleteSelectedRows: (state) => {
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
                .addCase(fetchData.pending, (state) => {
                    state.loading = true;
                    state.error = null;
                })
                .addCase(fetchData.fulfilled, (state, action) => {
                    state.loading = false;
                    state.data = action.payload;
                    state.filteredData = action.payload;
                })
                .addCase(fetchData.rejected, (state, action) => {
                    state.loading = false;
                    state.error = action.error.message || 'Ошибка загрузки данных';
                });
        },
    });

    return slice;
}

export default createUnifiedSlice;

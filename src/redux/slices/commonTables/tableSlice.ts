import {PayloadAction, createAsyncThunk, createSlice} from '@reduxjs/toolkit';

export interface PaginationState {
    page: number;
    pageSize: number;
}

export const fetchData = (name: string) =>
    createAsyncThunk(
        `${name}/fetchData`,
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
    summ?: number;
}

function createUnifiedSlice<T>(name: string, pageSize = 16) {
    const initialState: BaseState<T> = {
        data: [],
        filteredData: [],
        loading: false,
        error: null,
        searchQuery: '',
        pagination: {
            page: 1,
            pageSize: pageSize,
        },
        selectedRowIds: [],
    };

    const fetchDataThunk = fetchData(name);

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
                .addCase(fetchDataThunk.pending, (state) => {
                    state.loading = true;
                    state.error = null;
                })
                .addCase(fetchDataThunk.fulfilled, (state, action) => {
                    const fetchFrom = action.type?.split('/');

                    if (fetchFrom && fetchFrom[0] === 'stockOverview') {
                        state.data = action.payload.array;
                        state.filteredData = action.payload.array;
                        state.summ = action.payload.summ;
                    } else {
                        state.loading = false;
                        state.data = action.payload;
                        state.filteredData = action.payload;
                    }
                })
                .addCase(fetchDataThunk.rejected, (state, action) => {
                    state.loading = false;
                    state.error = action.error.message || 'Ошибка загрузки данных';
                });
        },
    });

    return slice;
}

export default createUnifiedSlice;

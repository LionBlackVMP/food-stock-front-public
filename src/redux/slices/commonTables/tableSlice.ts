import { calculatePageSize, getSortedData } from "@/hooks/hooks";
import {
  Draft,
  PayloadAction,
  createAsyncThunk,
  createSlice,
} from "@reduxjs/toolkit";
import moment from "moment";

export interface PaginationState {
  page: number;
  pageSize: number;
}

export interface SortMeta {
  order: string;
  column: string;
}

export const fetchData = (name: string) =>
  createAsyncThunk(
    `${name}/fetchData`,
    async (params: {
      id: string;
      apiFunction: (id: string) => Promise<{ data: any }>;
    }) => {
      const { id, apiFunction } = params;
      const response = await apiFunction(id);

      return response.data;
    },
  );
export interface BaseState<T> {
  data: T[];
  filteredData: T[];
  sortedData: T[];
  loading: boolean;
  error: string | null;
  searchQuery: string;
  pagination: PaginationState;
  selectedRowIds: string[];
  summ?: number;
  lastUpdate?: string;
  dateRange?: { start: { _timestamp: number }; end: { _timestamp: number } };
  sortMeta: SortMeta;
  fetchStatus: string;
}

function createUnifiedSlice<T>(
  name: string,
  height = 42,
  extraReducers?: (builder: any) => void,
) {
  const initialState: BaseState<T> = {
    data: [],
    filteredData: [],
    sortedData: [],
    lastUpdate: "",
    loading: false,
    error: null,
    searchQuery: "",
    pagination: {
      page: 1,
      pageSize: 5,
    },
    selectedRowIds: [],
    sortMeta: {
      order: "",
      column: "",
    },
    dateRange: {
      start: {
        _timestamp: 0,
      },
      end: {
        _timestamp: 0,
      },
    },
    fetchStatus: "",
  };

  const fetchDataThunk = fetchData(name);
  const slice = createSlice({
    name,
    initialState,
    reducers: {
      setSearchQuery: (state, action: PayloadAction<string>) => {
        state.searchQuery = action.payload;

        if (!state.searchQuery) {
          const sortedData = getSortedData(
            state.sortMeta.column,
            state.sortMeta.order,
            state.data,
          );

          state.sortedData = sortedData;
        }

        state.filteredData = state.sortedData.filter((item) =>
          JSON.stringify(item)
            .toLowerCase()
            .includes(action.payload.toLowerCase()),
        );

        const totalPages = Math.ceil(
          state.filteredData.length / state.pagination.pageSize,
        );

        if (state.pagination.page > totalPages && totalPages > 0) {
          state.pagination.page = totalPages;
        }
      },

      setDateRange: (
        state,
        action: PayloadAction<{
          start: { _timestamp: number };
          end: { _timestamp: number };
        }>,
      ) => {
        const { start, end } = action.payload;
        if (!start._timestamp && !end._timestamp) return;

        const startDate = moment(start._timestamp);
        const endDate = moment(end._timestamp);

        const filteredData = state.sortedData.filter((item) => {
          let suppliedAtLocal;
          if (name === "revisions") {
            suppliedAtLocal = (item as any)?.end_date;
          } else {
            suppliedAtLocal = (item as any)?.supplied_at_local;
          }
          const itemDate = moment(suppliedAtLocal, "DD-MM-YYYY HH:mm:ss");

          return itemDate.isBetween(startDate, endDate, undefined, "[]");
        });
        state.dateRange = {
          start,
          end,
        };
        state.filteredData = filteredData as Draft<T>[];
      },

      setfilteredData: (state, action: PayloadAction<T[]>) => {
        state.filteredData = action.payload as Draft<T>[];
        state.sortedData = action.payload as Draft<T>[];
      },

      setPagination: (state, action: PayloadAction<PaginationState>) => {
        if (
          state.pagination.page !== action.payload.page ||
          state.pagination.pageSize !== action.payload.pageSize
        )
          state.pagination = action.payload;
      },
      setPageSize: (state, action: PayloadAction<number>) => {
        const newPageSize = calculatePageSize(height, action.payload);
        const maxPage = Math.ceil(state.filteredData.length / newPageSize);

        if (state.pagination.page > maxPage) {
          state.pagination.page = maxPage;
        }

        state.pagination.pageSize = newPageSize;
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
      setSortedData: (
        state,
        action: PayloadAction<{ order: "asc" | "desc"; column: string }>,
      ) => {
        const { order, column } = action.payload;

        state.sortMeta.order = order;
        state.sortMeta.column = column;

        const sortedData = getSortedData(
          state.sortMeta.column,
          state.sortMeta.order,
          state.filteredData,
        );

        state.filteredData = sortedData;
        state.sortedData = sortedData;
      },
      clearFetchStatus: (state) => {
        state.fetchStatus = "";
      },
    },
    extraReducers: (builder) => {
      builder
        .addCase(fetchDataThunk.pending, (state) => {
          state.loading = true;
          state.error = null;
          state.data = [];
          state.filteredData = [];
          state.sortedData = [];
          if (name !== "neighborSearch") state.searchQuery = "";
          state.selectedRowIds = [];
          state.sortMeta = {
            order: "",
            column: "",
          };
          state.pagination = {
            ...state.pagination,
            page: 1,
          };
          state.summ = undefined;
        })
        .addCase(fetchDataThunk.fulfilled, (state, action) => {
          /* eslint-disable camelcase */
          const fetchFrom = action.type?.split("/");
          state.loading = false;
          if (
            fetchFrom &&
            ["stockOverview", "recentArrivals", "revisions"].includes(
              fetchFrom[0],
            )
          ) {
            const { array, summ, last_update } = action.payload;

            state.data = array;
            state.filteredData = array;
            state.sortedData = array;

            if (summ) state.summ = summ;
            if (last_update) state.lastUpdate = last_update;
          } else {
            state.data = action.payload;
            state.filteredData = action.payload;
            state.sortedData = action.payload;
          }
          /* eslint-enable camelcase */
        })
        .addCase(fetchDataThunk.rejected, (state, action) => {
          state.loading = false;
          state.error = action.error.message || "Ошибка загрузки данных";
        });

      if (extraReducers) {
        extraReducers(builder);
      }
    },
  });

  return slice;
}

export default createUnifiedSlice;

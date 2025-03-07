import { calculatePageSize } from "@/hooks/hooks";
import { getInvoices } from "../../api/units";
import { PaginationState } from "./commonTables/tableSlice";

import { PayloadAction, createAsyncThunk, createSlice } from "@reduxjs/toolkit";

interface Invoice {
  count: number;
  price_by_unit: number;
  stock_name: string;
  summ: number;
}

interface Invoices {
  incomes: Invoice[];
  invoice_number: string;
  supplied_at_local: string;
  supplier_name: string;
}

interface IncomeInvoices {
  data: Invoices;
  filteredData: Invoice[];
  loading: boolean;
  error: string | null;
  searchQuery: string;
  pagination: PaginationState;
}

export const fetchInvoices = createAsyncThunk<
  Invoices,
  { id: string; invoiceId: string }
>("invoices/fetchInvoices", async ({ id, invoiceId }) => {
  const response = await getInvoices(id, invoiceId);
  return response.data;
});

const initialState: IncomeInvoices = {
  data: {
    invoice_number: "",
    supplied_at_local: "",
    supplier_name: "",
    incomes: [],
  },
  filteredData: [],
  loading: false,
  error: null,
  searchQuery: "",
  pagination: {
    page: 1,
    pageSize: 5,
  },
};

const invoicesSlice = createSlice({
  name: "invoices",
  initialState,
  reducers: {
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;

      state.filteredData = state.data.incomes.filter((item) =>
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

    setPagination: (state, action: PayloadAction<PaginationState>) => {
      if (
        state.pagination.page !== action.payload.page ||
        state.pagination.pageSize !== action.payload.pageSize
      )
        state.pagination = action.payload;
    },
    setPageSize: (state, action: PayloadAction<number>) => {
      const newPageSize = calculatePageSize(40, action.payload);
      const maxPage = Math.ceil(state.filteredData.length / newPageSize);

      if (state.pagination.page > maxPage) {
        state.pagination.page = maxPage;
      }

      state.pagination.pageSize = newPageSize;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchInvoices.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.data = {
          invoice_number: "",
          supplied_at_local: "",
          supplier_name: "",
          incomes: [],
        };
        state.filteredData = [];
        state.pagination = {
          ...state.pagination,
          page: 1,
        };
        state.searchQuery = "";
      })
      .addCase(fetchInvoices.fulfilled, (state, action) => {
        state.loading = false;

        state.data = action.payload;
        state.filteredData = action.payload.incomes;
      })
      .addCase(fetchInvoices.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Ошибка загрузки данных";
      });
  },
});

export const { setSearchQuery, setPagination, setPageSize } =
  invoicesSlice.actions;

export default invoicesSlice.reducer;

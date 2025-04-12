import { calculatePageSize, getSortedData } from "@/hooks/hooks";
import { RootState } from "../store";
import {
  createSupplier,
  deleteSuplier,
  getAvailableSuppliers,
  getUnitSettings,
  putSettings,
  putSupplier,
} from "@/api/unitSettings";
import { PaginationState, SortMeta } from "./commonTables/tableSlice";

import { PayloadAction, createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export interface IncomeSchedule {
  id?: string;
  day_id: number;
  end_time: string;
  start_time: string;
}

export interface Supplier {
  frequency_income: boolean;
  income_schedule: IncomeSchedule[];
  days_before_order: number;
  stock_type: number | null;
  stock_type_id: number;
  supplier_id: string;
  id?: number;
  name?: string;
  supplierTime?: {
    days: string;
    time: string;
  };
}

interface UnitSettingsData {
  contact_phone: string;
  revision_frequency: boolean[];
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

interface FetchStatus {
  [key: string]: string;
  suppliers: string;
  deleteSupplier: string;
  unitSettings: string;
}
interface UnitSettings {
  data: UnitSettingsData;
  availableSuppliers: AvailableSuppliers;
  sortedData: Supplier[];
  filteredData: Supplier[];
  loading: boolean;
  error: string | null;
  searchQuery: string;
  pagination: PaginationState;
  supplier: Supplier;
  summ?: number;
  modalStatus: boolean;
  fetchStatus: FetchStatus;
  sortMeta: SortMeta;
}

export const fetchSetings = createAsyncThunk<GetUnitSettingsData, string>(
  "settings/fetchSetings",
  async (id: string) => {
    const [unitSettings, availableSuppliers] = await Promise.all([
      getUnitSettings(id),
      getAvailableSuppliers(id),
    ]);

    availableSuppliers.data.stocks.sort(
      (a: { id: number }, b: { id: number }) => a.id - b.id,
    );

    return {
      unitSettings: unitSettings.data,
      availableSuppliers: availableSuppliers.data,
    };
  },
);

export const upsertSupplier = createAsyncThunk<
  void,
  { unitId: string },
  { state: RootState }
>("settings/upsertSupplier ", async ({ unitId }, { getState }) => {
  const { supplier } = getState().settings;

  const days = supplier.supplierTime ? +supplier.supplierTime?.days : 1;

  const suppliers = {
    ...supplier,
    days_before_order: days,
  };
  delete suppliers.supplierTime;
  if (supplier.id) {
    await putSupplier(unitId, suppliers, supplier.id); // Если id существует, обновляем
  } else {
    await createSupplier(unitId, suppliers); // Если id нет, создаем нового поставщика
  }
});

export const deleteSuplierRow = createAsyncThunk<
  number,
  { unitId: string; id: number }
>("settings/deleteRow", async ({ unitId, id }) => {
  await deleteSuplier(unitId, id);
  return id;
});

export const updatedSettings = createAsyncThunk<
  void,
  { unitId: string },
  { state: RootState }
>("settings/updatedRevisionsFrequency", async ({ unitId }, { getState }) => {
  const { data } = getState().settings;

  await putSettings(unitId, {
    contact_phone: data.contact_phone,
    revision_frequency: data.revision_frequency,
  });
});

const initialState: UnitSettings = {
  data: {
    contact_phone: "",
    revision_frequency: [false, false, false],
    suppliers: [],
  },
  availableSuppliers: {
    suppliers: [],
    stocks: [],
  },
  supplier: {
    frequency_income: false,
    income_schedule: [],
    days_before_order: 1,
    stock_type: null,
    stock_type_id: 0,
    supplier_id: "",
    supplierTime: {
      days: "1",
      time: "00:00",
    },
  },
  fetchStatus: {
    suppliers: "",
    deleteSupplier: "",
    unitSettings: "",
  },
  sortMeta: {
    order: "",
    column: "",
  },
  modalStatus: false,
  filteredData: [],
  sortedData: [],
  loading: false,
  error: null,
  searchQuery: "",
  pagination: {
    page: 1,
    pageSize: 5,
  },
};

const unitSettingsSlice = createSlice({
  name: "settings",
  initialState,
  reducers: {
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;

      if (!state.searchQuery) {
        const sortedData = getSortedData(
          state.sortMeta.column,
          state.sortMeta.order,
          state.data.suppliers,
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

    setfilteredData: (state, action) => {
      state.filteredData = action.payload;
      state.sortedData = action.payload;
    },
    setPagination: (state, action: PayloadAction<PaginationState>) => {
      if (
        state.pagination.page !== action.payload.page ||
        state.pagination.pageSize !== action.payload.pageSize
      )
        state.pagination = action.payload;
    },
    setPageSize: (state, action: PayloadAction<number>) => {
      const newPageSize = calculatePageSize(44, action.payload);
      const maxPage = Math.ceil(state.filteredData.length / newPageSize);

      if (state.pagination.page > maxPage) {
        state.pagination.page = maxPage;
      }

      state.pagination.pageSize = newPageSize;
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
    setContactPhone: (state, action: PayloadAction<string>) => {
      const regNum = action.payload
        .replace(/[^\d+]/g, "") // Убираем все, кроме цифр и "+"
        .replace(/(?!^\+)\+/g, ""); // Убираем "+" в любом месте, кроме начала строки

      if (regNum.split("").length > 12) return;
      if (regNum.startsWith("+")) {
        state.data.contact_phone = regNum;
      } else if (regNum.startsWith("8")) {
        state.data.contact_phone = "+7" + regNum.slice(1);
      } else {
        state.data.contact_phone = regNum ? "+" + regNum : regNum;
      }
    },
    setIsDaily: (state, action: PayloadAction<boolean>) => {
      state.data.revision_frequency[0] = action.payload;
    },
    setIsWeekly: (state, action: PayloadAction<boolean>) => {
      state.data.revision_frequency[1] = action.payload;
    },
    setIsMonthly: (state, action: PayloadAction<boolean>) => {
      state.data.revision_frequency[2] = action.payload;
    },
    updateSupplier: (state, action) => {
      state.supplier = action.payload;
    },
    setSuplier: (state, action) => {
      state.supplier.supplier_id = action.payload;
    },
    setStockType: (state, action) => {
      state.supplier.stock_type = action.payload;
    },
    setDays: (state, action) => {
      if (state.supplier.supplierTime)
        state.supplier.supplierTime.days = action.payload;
    },
    setTime: (state, action) => {
      if (state.supplier.supplierTime)
        state.supplier.supplierTime.time = action.payload;
    },
    setSchedule: (state, action) => {
      state.supplier.frequency_income = action.payload;
    },
    setModalStatus: (state, action) => {
      state.modalStatus = action.payload;
    },
    setIncomeSchedule: (state, action) => {
      state.supplier.income_schedule = action.payload;
    },
    prepareIncomeSchedule: (state) => {
      if (state.supplier.frequency_income) {
        const updatedIncomeSchedule = state.supplier.income_schedule.map(
          // eslint-disable-next-line camelcase
          ({ id, ...rest }) => {
            const { day_id: _dayId, ...restOfRest } = rest;
            return { day_id: +String(id), ...restOfRest };
          },
        );
        state.supplier.income_schedule = updatedIncomeSchedule;
      }
    },
    clearFetchStatus: (state, action) => {
      state.fetchStatus[action.payload as string] = "";
    },
    clearSupplier: (state) => {
      state.supplier = { ...initialState.supplier };
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchSetings.pending, (state) => {
        state.data = {
          contact_phone: "",
          revision_frequency: [false, false, false],
          suppliers: [],
        };
        state.availableSuppliers = {
          suppliers: [],
          stocks: [],
        };
        state.filteredData = [];
        state.sortedData = [];
        state.searchQuery = "";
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
        state.sortedData = action.payload.unitSettings.suppliers;

        state.availableSuppliers = action.payload.availableSuppliers;
      })
      .addCase(fetchSetings.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Ошибка загрузки данных";
      })
      .addCase(deleteSuplierRow.pending, (state) => {
        state.loading = true;
        state.fetchStatus.suppliers = "loading";
      })
      .addCase(deleteSuplierRow.fulfilled, (state, action) => {
        state.loading = false;
        state.fetchStatus.suppliers = "success";
        state.data.suppliers = state.data.suppliers.filter(
          (row) => row.id !== action.payload,
        );
        state.filteredData = state.filteredData.filter(
          (row) => row.id !== action.payload,
        );
        state.sortedData = state.sortedData.filter(
          (row) => row.id !== action.payload,
        );
      })
      .addCase(deleteSuplierRow.rejected, (state, action) => {
        state.loading = false;
        state.fetchStatus.suppliers = "error";
        state.error = action.error.message || "Ошибка удаления данных";
      })
      .addCase(upsertSupplier.pending, (state) => {
        state.fetchStatus.suppliers = "loading";
      })
      .addCase(upsertSupplier.fulfilled, (state) => {
        state.fetchStatus.suppliers = "success";
      })
      .addCase(upsertSupplier.rejected, (state) => {
        state.fetchStatus.suppliers = "error";
      })
      .addCase(updatedSettings.pending, (state) => {
        state.fetchStatus.unitSettings = "loading";
      })
      .addCase(updatedSettings.fulfilled, (state) => {
        state.fetchStatus.unitSettings = "success";
      })
      .addCase(updatedSettings.rejected, (state) => {
        state.fetchStatus.unitSettings = "error";
      });
  },
});

export const {
  setSearchQuery,
  setPagination,
  setPageSize,
  setfilteredData,
  setSortedData,
  setContactPhone,
  setDays,
  setTime,
  updateSupplier,
  setSuplier,
  setSchedule,
  setModalStatus,
  setStockType,
  setIsDaily,
  setIsWeekly,
  setIsMonthly,
  setIncomeSchedule,
  prepareIncomeSchedule,
  clearFetchStatus,
  clearSupplier,
} = unitSettingsSlice.actions;

export default unitSettingsSlice.reducer;

import { RootState } from "../store";
import {
  createSupplier,
  deleteSuplier,
  getAvailableSuppliers,
  getUnitSettings,
  putSettings,
} from "./../../api/units";
import { PaginationState } from "./commonTables/tableSlice";

import { PayloadAction, createAsyncThunk, createSlice } from "@reduxjs/toolkit";

interface IncomeSchedule {
  day_id: number;
  end_time: string;
  start_time: string;
}

export interface Supplier {
  frequency_income: boolean;
  income_schedule: IncomeSchedule[];
  seconds_before_order: number;
  stock_type: number;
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

interface UnitSettings {
  data: UnitSettingsData;
  availableSuppliers: AvailableSuppliers;
  filteredData: Supplier[];
  loading: boolean;
  error: string | null;
  searchQuery: string;
  pagination: PaginationState;
  supplier: Supplier;
  summ?: number;
}

export const fetchSetings = createAsyncThunk<GetUnitSettingsData, string>(
  "settings/fetchSetings",
  async (id: string) => {
    const [unitSettings, availableSuppliers] = await Promise.all([
      getUnitSettings(id),
      getAvailableSuppliers(id),
    ]);

    return {
      unitSettings: unitSettings.data,
      availableSuppliers: availableSuppliers.data,
    };
  },
);

export const createNewSupplier = createAsyncThunk<
  void, // Что возвращает ваш thunk (в данном случае ничего, поэтому `void`)
  { unitId: string }, // Тип параметра, передаваемого в thunk
  { state: RootState } // Тип состояния Redux
>("settings/createNewSupplier", async ({ unitId }, { getState }) => {
  // Получение supplier из Redux-состояния
  const { supplier } = getState().settings;
  let daysInSeconds;

  if (supplier.supplierTime) {
    daysInSeconds = parseInt(supplier.supplierTime.days, 10) * 86400;
  }
  const suppliers = { ...supplier, seconds_before_order: daysInSeconds };
  delete suppliers.supplierTime;
  await createSupplier(unitId, suppliers);
});

export const deleteSuplierRow = createAsyncThunk<
  number,
  { unitId: string; id: number }
>("settings/deleteRow", async ({ unitId, id }) => {
  await deleteSuplier(unitId, id);
  return id;
});

export const updatedSettings = createAsyncThunk<
  void, // Что возвращает ваш thunk (в данном случае ничего, поэтому `void`)
  { unitId: string }, // Тип параметра, передаваемого в thunk
  { state: RootState } // Тип состояния Redux
>("settings/updatedRevisionsFrequency", async ({ unitId }, { getState }) => {
  // Получение supplier из Redux-состояния
  const { data } = getState().settings;
  const formatPhoneNumber = (phone: string) =>
    phone.replace(/\D/g, "").slice(1);

  const formattedPhone = formatPhoneNumber(data.contact_phone);
  await putSettings(unitId, {
    contact_phone: formattedPhone,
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
    seconds_before_order: 0,
    stock_type: 0,
    supplier_id: "",
    supplierTime: {
      days: "0",
      time: "00:00",
    },
  },

  filteredData: [],
  loading: false,
  error: null,
  searchQuery: "",
  pagination: {
    page: 1,
    pageSize: 16,
  },
};

const unitSettingsSlice = createSlice({
  name: "settings",
  initialState,
  reducers: {
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
      state.filteredData = state.data.suppliers.filter((item) =>
        JSON.stringify(item)
          .toLowerCase()
          .includes(action.payload.toLowerCase()),
      );
    },
    setPagination: (state, action: PayloadAction<PaginationState>) => {
      state.pagination = action.payload;
    },
    setContactPhone: (state, action: PayloadAction<string>) => {
      // Убираем все символы, кроме цифр
      // const format = "(+7) xxx xxx xx xx";
      const phone = action.payload.split(" ");

      phone.splice(0, 1);

      const onlyNumbers = action.payload;
      // const onlyNumbers = phone.join("").replace(/\D/g, "");

      // for (let i = 0; onlyNumbers.length < i; i++) {
      //   format = format.replace('x', numbers[i]);
      // }
      const splittedPhone = state.data.contact_phone?.split("");

      if (!state.data.contact_phone) {
        state.data.contact_phone = "(+7) " + onlyNumbers;
      } else if (onlyNumbers) {
        if (splittedPhone.length === 18) return;
        if ([7, 11, 14].includes(splittedPhone?.length)) {
          state.data.contact_phone = onlyNumbers + " ";
        } else {
          state.data.contact_phone = onlyNumbers;
        }
      } else {
        state.data.contact_phone = onlyNumbers;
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
        state.availableSuppliers = action.payload.availableSuppliers;
      })
      .addCase(fetchSetings.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Ошибка загрузки данных";
      })
      .addCase(deleteSuplierRow.pending, (state) => {
        state.loading = true;
      })
      .addCase(deleteSuplierRow.fulfilled, (state, action) => {
        state.loading = false;
        state.data.suppliers = state.data.suppliers.filter(
          (row) => row.id !== action.payload,
        );
        state.filteredData = state.filteredData.filter(
          (row) => row.id !== action.payload,
        );
      })
      .addCase(deleteSuplierRow.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Ошибка удаления данных";
      });
  },
});

// Экспортируем действия и редьюсер
export const {
  setSearchQuery,
  setPagination,
  setContactPhone,
  setDays,
  setTime,
  setSuplier,
  setSchedule,
  setStockType,
  setIsDaily,
  setIsWeekly,
  setIsMonthly,
} = unitSettingsSlice.actions;

export default unitSettingsSlice.reducer;

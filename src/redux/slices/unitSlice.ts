import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { deleteAlert, postAlert } from "@/api/alerts";
import { getUnitContent } from "@/api/units";
import { calculatePageSize } from "@/hooks/hooks";

export interface ButtonItem {
  id: number;
  text: string;
  external_link?: string;
  is_inventory_stock?: boolean;
}

export interface AlertType {
  id: number;
  header: string;
  text: string;
  type: number;
  is_hideable: boolean;
  buttons?: ButtonItem[]; // Опциональное поле
}

export interface CloseProduct {
  days_before_end: number;
  name: string;
  measurement_unit: string;
  quantity: number;
}

export interface EndedProduct {
  end_time: string;
  name: string;
  reason: string;
}

export const fetchUnitContent = createAsyncThunk(
  "unit/fetchUnitContent",
  async (id: string) => {
    const response = await getUnitContent(id);
    return response.data;
  },
);

export const removeAlert = createAsyncThunk<
  number, // Тип возвращаемого значения (id)
  { unitId: string; id: number }
>("unit/removeAlert", async ({ unitId, id }) => {
  await deleteAlert(unitId, id);
  return id;
});

export const postActionAlert = createAsyncThunk<
  number, // Тип возвращаемого значения (id)
  { unitId: string; id: number; buttonId: number }
>("unit/postActionAlert", async ({ unitId, id, buttonId }) => {
  const button = {
    button_id: buttonId,
  };
  await postAlert(unitId, id, button);
  return id;
});

interface PaginationState {
  page: number;
  pageSize: number;
}

interface Unit {
  alerts: AlertType[];
  close_products: CloseProduct[];
  ended_products: EndedProduct[];
  stop_products_update: string;
  stops_ingredients_update: string;
  close_ingredients_update: string;
}

interface UnitState {
  unit: Unit;
  loading: boolean;
  error: string | null;
  alertsPagination: PaginationState;
  closePagination: PaginationState;
  endedPagination: PaginationState;
  filteredAlerts: AlertType[];
  filteredCloseProducts: CloseProduct[];
  filteredEndedProducts: EndedProduct[];
}

const pageSize = calculatePageSize(70);

const initialState: UnitState = {
  unit: {
    alerts: [],
    close_products: [],
    ended_products: [],
    stop_products_update: "",
    stops_ingredients_update: "",
    close_ingredients_update: "",
  },
  loading: false,
  error: null,
  alertsPagination: {
    page: 1,
    pageSize: 6,
  },
  closePagination: {
    page: 1,
    pageSize: pageSize,
  },
  endedPagination: {
    page: 1,
    pageSize: pageSize,
  },
  filteredAlerts: [],
  filteredCloseProducts: [],
  filteredEndedProducts: [],
};

export const unitSlice = createSlice({
  name: "unit",
  initialState,
  reducers: {
    setAlertsPagination: (state, action) => {
      state.alertsPagination = action.payload;
    },
    setClosePagination: (state, action) => {
      state.closePagination = action.payload;
    },
    setEndedPagination: (state, action) => {
      state.endedPagination = action.payload;
    },
    setFilteredAlerts: (state) => {
      const { page, pageSize } = state.alertsPagination;

      const indexOfLastAlert = page * pageSize;
      const indexOfFirstAlert = indexOfLastAlert - pageSize;

      state.filteredAlerts = state.unit.alerts.slice(
        indexOfFirstAlert,
        indexOfLastAlert,
      );
    },

    setFilteredCloseProducts: (state) => {
      const { page, pageSize } = state.closePagination;
      const indexOfLastProduct = page * pageSize;
      const indexOfFirstProduct = indexOfLastProduct - pageSize;

      state.filteredCloseProducts = state.unit.close_products.slice(
        indexOfFirstProduct,
        indexOfLastProduct,
      );
    },
    setFilteredEndedProducts: (state) => {
      const { page, pageSize } = state.endedPagination;
      const indexOfLastProduct = page * pageSize;
      const indexOfFirstProduct = indexOfLastProduct - pageSize;

      state.filteredEndedProducts = state.unit.ended_products.slice(
        indexOfFirstProduct,
        indexOfLastProduct,
      );
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUnitContent.pending, (state) => {
        Object.assign(state, initialState);
        state.loading = true;
      })
      .addCase(fetchUnitContent.fulfilled, (state, action) => {
        state.loading = false;
        state.unit = action.payload;

        state.filteredAlerts = action.payload.alerts.slice(
          0,
          state.alertsPagination.pageSize,
        );
        state.filteredCloseProducts = action.payload.close_products.slice(
          0,
          state.closePagination.pageSize,
        );
        state.filteredEndedProducts = action.payload.ended_products.slice(
          0,
          state.endedPagination.pageSize,
        );
      })
      .addCase(fetchUnitContent.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Ошибка загрузки данных";
      })
      .addCase(removeAlert.fulfilled, (state, action) => {
        const id = action.payload;
        state.unit.alerts = state.unit.alerts.filter(
          (alert) => alert.id !== id,
        );

        const { page, pageSize } = state.alertsPagination;
        const indexOfLast = page * pageSize;
        const indexOfFirst = indexOfLast - pageSize;
        state.filteredAlerts = state.unit.alerts.slice(
          indexOfFirst,
          indexOfLast,
        );
      })
      .addCase(removeAlert.rejected, (state, action) => {
        state.error = action.error.message || "Ошибка загрузки данных";
      })
      .addCase(postActionAlert.fulfilled, (state, action) => {
        const id = action.payload;
        state.unit.alerts = state.unit.alerts.filter(
          (alert) => alert.id !== id,
        );
      })
      .addCase(postActionAlert.rejected, (state, action) => {
        state.error = action.error.message || "Ошибка загрузки данных";
      });
  },
});

export const {
  setAlertsPagination,
  setClosePagination,
  setEndedPagination,
  setFilteredAlerts,
  setFilteredCloseProducts,
  setFilteredEndedProducts,
} = unitSlice.actions;

export default unitSlice.reducer;

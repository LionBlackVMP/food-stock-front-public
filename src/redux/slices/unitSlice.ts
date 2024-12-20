import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { getUnitContent } from "@/api/units";
import { calculatePageSize } from "@/hooks/hooks";

export interface AlertType {
  header: string;
  text: string;
  type: number;
}

export interface CloseProduct {
  days_before_end: number;
  name: string;
}

export interface EndedProduct {
  end_time: string;
  name: string;
}

export const fetchUnitContent = createAsyncThunk(
  "unit/fetchUnitContent",
  async (id: string) => {
    const response = await getUnitContent(id);

    // response.data.alerts.push(
    //   {
    //     header: "Ошибка подключения",
    //     text: "Не удалось подключиться к серверу. Попробуйте позже.",
    //   },
    //   {
    //     header: "Недостаточно прав",
    //     text: "У вас недостаточно прав для выполнения данного действия.",
    //   },
    //   {
    //     header: "Уведомление",
    //     text: "Новое обновление доступно для загрузки.",
    //   },
    //   {
    //     header: "Ошибка подключения",
    //     text: "Не удалось подключиться к серверу. Попробуйте позже.",
    //   },
    //   {
    //     header: "Недостаточно прав",
    //     text: "У вас недостаточно прав для выполнения данного действия.",
    //   },
    //   {
    //     header: "Уведомление",
    //     text: "Новое обновление доступно для загрузки.",
    //   },
    //   {
    //     header: "Ошибка подключения",
    //     text: "Не удалось подключиться к серверу. Попробуйте позже.",
    //   },
    //   {
    //     header: "Недостаточно прав",
    //     text: "У вас недостаточно прав для выполнения данного действия.",
    //   },
    //   {
    //     header: "Уведомление",
    //     text: "Новое обновление доступно для загрузки.",
    //   },
    //   {
    //     header: "Ошибка подключения",
    //     text: "Не удалось подключиться к серверу. Попробуйте позже.",
    //   },
    //   {
    //     header: "Недостаточно прав",
    //     text: "У вас недостаточно прав для выполнения данного действия.",
    //   },
    // );

    return response.data;
  },
);

interface PaginationState {
  page: number;
  pageSize: number;
}

interface Unit {
  alerts: AlertType[];
  close_products: CloseProduct[];
  ended_products: EndedProduct[];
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

const pageSize = calculatePageSize(80);

const initialState: UnitState = {
  unit: {
    alerts: [],
    close_products: [],
    ended_products: [],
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
        state.loading = true;
        state.error = null;
        state.unit = {
          alerts: [],
          close_products: [],
          ended_products: [],
        };

        state.loading = false;
        state.error = null;

        state.filteredAlerts = [];
        state.filteredCloseProducts = [];
        state.filteredEndedProducts = [];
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

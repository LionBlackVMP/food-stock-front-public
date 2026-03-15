/* eslint-disable camelcase */
import { createAsyncThunk } from "@reduxjs/toolkit";
import createUnifiedSlice, { fetchData } from "./tableSlice";
import {
  getStockOverview,
  putExlcudeIngredient,
} from "@/mocks/api/inventoryStocks";

export interface StockOverviewData {
  id: string;
  name: string;
  supplier_name: string;
  quantity: number;
  days_until_balance_runs_out: number;
  avg_weekday_expense: number;
  avg_weekend_expense: number;
  balance_in_money: number;
  price_per_unit: number;
  currency: string;
  is_exclude: boolean;
  is_stopped: boolean;
  measurement_unit: string;
}

const stockOverviewSlice = createUnifiedSlice<StockOverviewData>(
  "stockOverview",
  47,
  (builder) => {
    builder.addCase(
      excludeIngredient.pending,
      (state: { fetchStatus: string }) => {
        state.fetchStatus = "loading";
      },
    );
    builder.addCase(
      excludeIngredient.fulfilled,
      (
        state: {
          fetchStatus: string;
          filteredData: any;
          data: StockOverviewData[];
        },
        action: {
          meta: {
            arg: {
              ingredientId: string;
              excludeStatus: { is_exclude: boolean };
            };
          };
        },
      ) => {
        const { ingredientId, excludeStatus } = action.meta.arg;
        const { is_exclude } = excludeStatus;

        state.data = state.data.map((item) =>
          item.id === ingredientId ? { ...item, is_exclude } : item,
        );
        state.filteredData = state.filteredData.map((item: { id: string }) =>
          item.id === ingredientId ? { ...item, is_exclude } : item,
        );
        state.fetchStatus = "success";
      },
    );
    builder.addCase(
      excludeIngredient.rejected,
      (state: { fetchStatus: string }) => {
        state.fetchStatus = "error";
      },
    );
  },
);

export const fetchStockOverview = (id: string) =>
  fetchData("stockOverview")({ apiFunction: getStockOverview, id });

export const excludeIngredient = createAsyncThunk(
  `excludeIngredient`,
  async (params: {
    unitId: string;
    ingredientId: string;
    excludeStatus: any;
  }) => {
    const { unitId, ingredientId, excludeStatus } = params;

    await putExlcudeIngredient(unitId, ingredientId, excludeStatus);
  },
);

export const {
  setSearchQuery,
  setPagination,
  setSelectedRows,
  deleteSelectedRows,
  setfilteredData,
  setSortedData,
  clearFetchStatus,
  setPageSize,
} = stockOverviewSlice.actions;

export default stockOverviewSlice.reducer;

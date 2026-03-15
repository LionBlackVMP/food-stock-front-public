import createUnifiedSlice, { fetchData } from "./tableSlice";
import { getOrderHelper } from "@/mocks/api/units";

export interface OrderHelperData {
  days_until_balance_runs_out?: number;
  end_date?: string;
  is_stop: boolean;
  stock_name: string;
  supplier_name: string;
}

const orderHelperSlice = createUnifiedSlice<OrderHelperData>("orderHelper");

export const fetchOrderHelper = (id: string) =>
  fetchData("orderHelper")({ apiFunction: getOrderHelper, id });

export const {
  setSearchQuery,
  setPagination,
  setSelectedRows,
  deleteSelectedRows,
  setfilteredData,
  setSortedData,
  setPageSize,
} = orderHelperSlice.actions;

export default orderHelperSlice.reducer;

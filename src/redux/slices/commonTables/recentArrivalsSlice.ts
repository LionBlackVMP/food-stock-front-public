import createUnifiedSlice, { fetchData } from "./tableSlice";
import { getRecentArrivals } from "@/mocks/api/units";

interface RecentArrivals {
  summ: number;
  invoice_number: string;
  supplied_at_local: string;
  supplier_name: string;
}

const recentArrivalsSlice = createUnifiedSlice<RecentArrivals>(
  "recentArrivals",
  55,
);
export const fetchRecentArrivals = (id: string) =>
  fetchData("recentArrivals")({ apiFunction: getRecentArrivals, id });

export const {
  setSearchQuery,
  setPagination,
  setSelectedRows,
  deleteSelectedRows,
  setfilteredData,
  setSortedData,
  setDateRange,
  setPageSize,
} = recentArrivalsSlice.actions;

export default recentArrivalsSlice.reducer;

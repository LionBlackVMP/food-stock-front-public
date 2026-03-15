import createUnifiedSlice, { fetchData } from "./tableSlice";
import { getUpcomingDeliveries } from "@/mocks/api/alerts";

export interface UpcomingDeliveriesData {
  change_time: string;
  id: number;
  is_regular: boolean;
  state: string;
  supplier_name: string;
  supply_date: string;
  type: number;
}

const upcomingDeliveriesSlice =
  createUnifiedSlice<UpcomingDeliveriesData>("upcomingdeliveries");

export const fetchUpcomingDeliveries = (id: string) =>
  fetchData("upcomingdeliveries")({ apiFunction: getUpcomingDeliveries, id });

export const {
  setSearchQuery,
  setPagination,
  setSelectedRows,
  deleteSelectedRows,
  setfilteredData,
  setSortedData,
  setPageSize,
} = upcomingDeliveriesSlice.actions;

export default upcomingDeliveriesSlice.reducer;

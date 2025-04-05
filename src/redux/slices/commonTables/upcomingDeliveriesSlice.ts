import createUnifiedSlice, { fetchData } from "./tableSlice";
import { getUpcomingDeliveries } from "@/api/units";

export interface ClusterSearchData {
  contact_phone: string;
  id: string;
  measurement_unit: string;
  quantity: number;
  stock_id: string;
  stock_name: string;
  unit_id: string;
  unit_name: string;
}

const upcomingDeliveriesSlice =
  createUnifiedSlice<ClusterSearchData>("upcomingdeliveries");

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

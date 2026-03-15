import createUnifiedSlice, { fetchData } from "./tableSlice";
import { getclusterSearch } from "@/mocks/api/units";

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

const clusterSearchSlice =
  createUnifiedSlice<ClusterSearchData>("clusterSearch");

export const fetchClusterSearch = (id: string) =>
  fetchData("clusterSearch")({ apiFunction: getclusterSearch, id });

export const {
  setSearchQuery,
  setPagination,
  setSelectedRows,
  deleteSelectedRows,
  setfilteredData,
  setSortedData,
  setPageSize,
} = clusterSearchSlice.actions;

export default clusterSearchSlice.reducer;

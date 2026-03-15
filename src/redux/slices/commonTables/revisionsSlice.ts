import createUnifiedSlice, { fetchData } from "./tableSlice";
import { getRevisions } from "@/mocks/api/units";

export interface RevisionsData {
  change_date: string;
  end_date: string;
  id: string;
  type_of_periodicity: string;
}

const revisionsSlice = createUnifiedSlice<RevisionsData>("revisions");
export const fetchRevisions = (id: string) =>
  fetchData("revisions")({ apiFunction: getRevisions, id });

export const {
  setSearchQuery,
  setPagination,
  setSelectedRows,
  deleteSelectedRows,
  setfilteredData,
  setSortedData,
  setDateRange,
  setPageSize,
} = revisionsSlice.actions;

export default revisionsSlice.reducer;

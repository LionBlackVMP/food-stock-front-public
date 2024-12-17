import createUnifiedSlice, {fetchData} from './tableSlice';
import {getNeighborSearch} from '@/api/units';

export interface NeighborSearchData {
    contact_phone: string;
    id: string;
    measurement_unit: string;
    quantity: number;
    stock_id: string;
    stock_name: string;
    unit_id: string;
    unit_name: string;
}

const neighborSearchSlice = createUnifiedSlice<NeighborSearchData>('neighborSearch');

export const fetchNeighborSearch = (id: string) =>
    fetchData('neighborSearch')({apiFunction: getNeighborSearch, id});

export const {
    setSearchQuery,
    setPagination,
    setSelectedRows,
    deleteSelectedRows,
    setfilteredData,
    setSortedData,
} = neighborSearchSlice.actions;

export default neighborSearchSlice.reducer;

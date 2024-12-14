import createUnifiedSlice, {fetchData} from './tableSlice';
import {getStockOverview} from '@/api/units';

export interface StockOverviewData {
    name: string;
    supplier_name: string;
    quantity: number;
    days_until_balance_runs_out: number;
    avg_weekday_expense: number;
    avg_weekend_expense: number;
    balance_in_money: number;
    price_per_unit: number;
    currency: string;
    measurement_unit: string;
}

const stockOverviewSlice = createUnifiedSlice<StockOverviewData>('stockOverview');

export const fetchStockOverview = (id: string) =>
    fetchData('stockOverview')({apiFunction: getStockOverview, id});

export const {
    setSearchQuery,
    setPagination,
    setSelectedRows,
    deleteSelectedRows,
    setfilteredData,
    setSortedData,
} = stockOverviewSlice.actions;

export default stockOverviewSlice.reducer;

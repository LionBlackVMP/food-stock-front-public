import createUnifiedSlice, {fetchData} from './tableSlice';
import {getOrderHelper} from '@/api/units';

export interface OrderHelperData {
    days_until_balance_runs_out?: number;
    end_date?: string;
    is_stop: boolean;
    stock_name: string;
    supplier_name: string;
}

// Создаём слайс для orderHelperSliceData
export const orderHelperSlice = createUnifiedSlice<OrderHelperData>('orderHelper');

// Используем fetchData для загрузки данных
export const fetchOrderHelper = (id: string) => fetchData({apiFunction: getOrderHelper, id});

// Экспортируем действия
export const {setSearchQuery, setPagination, setSelectedRows, deleteSelectedRows} =
    orderHelperSlice.actions;

// Экспортируем редьюсер
export default orderHelperSlice.reducer;

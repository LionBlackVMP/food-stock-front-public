import {PayloadAction, createSlice} from '@reduxjs/toolkit';

interface OrderHelperData {
    end_date: string;
    id: number;
    stock_name: string;
    supplier_name: string;
}

// Пример данных
const orderHelperData: OrderHelperData[] = [
    {
        end_date: '2023-12-31',
        id: 1,
        stock_name: 'Склад 1',
        supplier_name: 'Поставщик 1',
    },
    {
        end_date: '2024-01-15',
        id: 2,
        stock_name: 'Склад 2',
        supplier_name: 'Поставщик 2',
    },
];

interface OrderHelperState {
    initialData: OrderHelperData[];
}

const initialState: OrderHelperState = {
    initialData: orderHelperData,
};

export const orderHelperSlice = createSlice({
    name: 'orderHelper',
    initialState,
    reducers: {
        deleteRows: (state, action: PayloadAction<number[]>) => {
            state.initialData = state.initialData.filter(
                (item) => !action.payload.includes(item.id),
            );
        },
    },
});

export const {deleteRows} = orderHelperSlice.actions;
export default orderHelperSlice.reducer;

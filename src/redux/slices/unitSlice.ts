import {createSlice} from '@reduxjs/toolkit';

export interface AlertType {
    header: string;
    text: string;
    type: number;
}

export interface CloseProduct {
    days_before_end: number;
    name: string;
}

export interface EndedProduct {
    end_time: string;
    name: string;
}
interface Unit {
    alerts: AlertType[];
    close_products: CloseProduct[];
    ended_products: EndedProduct[];
}

//todo настроить типы к цветам алертов
const unit: Unit = {
    alerts: [
        {header: 'Внимание', text: 'Некоторые продукты заканчиваются скоро', type: 1},
        {header: 'Внимание', text: 'Некоторые продукты уже закончились', type: 2},
        {header: 'Внимание', text: 'Скоро ожидается поставка бургеров', type: 3},
    ],
    close_products: [
        {days_before_end: 5, name: 'Продукт A'},
        {days_before_end: 3, name: 'Продукт B'},
        {days_before_end: 3, name: 'Продукт B'},
    ],
    ended_products: [
        {end_time: '2024-12-01', name: 'Продукт X'},
        {end_time: '2024-11-20', name: 'Продукт Y'},
    ],
};

interface UnitState {
    initialData: Unit;
}

const initialState: UnitState = {
    initialData: unit,
};

export const unitSlice = createSlice({
    name: 'unit',
    initialState,
    reducers: {},
});

export default unitSlice.reducer;

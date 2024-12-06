import {createSlice} from '@reduxjs/toolkit';

interface Alert {
    header: string;
    text: string;
    type: number;
}

interface CloseProduct {
    days_before_end: number;
    name: string;
}

interface EndedProduct {
    end_time: string;
    name: string;
}

interface Unit {
    alerts: Alert[];
    close_products: CloseProduct[];
    ended_products: EndedProduct[];
}

const unit: Unit[] = [
    {
        alerts: [{header: 'Внимание', text: 'Некоторые продукты заканчиваются скоро', type: 1}],
        close_products: [
            {days_before_end: 5, name: 'Продукт A'},
            {days_before_end: 3, name: 'Продукт B'},
        ],
        ended_products: [
            {end_time: '2024-12-01', name: 'Продукт X'},
            {end_time: '2024-11-20', name: 'Продукт Y'},
        ],
    },
];

interface UnitState {
    initialData: Unit[];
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

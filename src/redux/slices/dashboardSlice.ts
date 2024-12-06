import {createSlice} from '@reduxjs/toolkit';

interface Units {
    id: string;
    name: string;
    stops_count: string;
}

const units: Units[] = [
    {
        id: '1',
        name: 'Подразделение 1',
        stops_count: '10',
    },
    {
        id: '2',
        name: 'Подразделение 2',
        stops_count: '15',
    },
    {
        id: '3',
        name: 'Подразделение 3',
        stops_count: '8',
    },
    {
        id: '4',
        name: 'Подразделение 4',
        stops_count: '20',
    },
    {
        id: '5',
        name: 'Подразделение 5',
        stops_count: '0',
    },
];

interface UnitsState {
    initialData: Units[];
}

const initialState: UnitsState = {
    initialData: units,
};

export const unitSlice = createSlice({
    name: 'units',
    initialState,
    reducers: {},
});

export default unitSlice.reducer;

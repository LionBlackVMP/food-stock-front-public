import {useDispatch} from 'react-redux';
import type {AppDispatch} from '@/redux/store';
import moment from 'moment';

export const useAppDispatch = () => useDispatch<AppDispatch>();

export const setEndedProducts = (time: string): string => {
    const endTime = moment(time, 'DD-MM-YYYY HH:mm:ss');
    const now = moment();
    const diffInDays = now.diff(endTime, 'days');
    const lastDigit = diffInDays % 10;
    const isTeen = Math.floor((diffInDays % 100) / 10) === 1;

    if (diffInDays < 1) {
        return `Закончилось менее суток назад`;
    }

    if (!isTeen) {
        if (lastDigit === 1) {
            return `Закончилось ${diffInDays} день назад`;
        }
        if (lastDigit >= 2 && lastDigit <= 4) {
            return `Закончилось ${diffInDays} дня назад`;
        }
    }

    return `Закончилось ${diffInDays} дней назад`;
};

export const setCloseProducts = (time: number): string => {
    let query = '';

    if (time === 0) {
        query = `Осталось меньше дня`;
    } else if (time === 1) {
        query = `Остался ${time} день`;
    } else if (time > 1 && time < 5) {
        query = `Осталось ${time} дня`;
    } else {
        query = `Осталось ${time} дней`;
    }

    return query;
};

export const formatNumber = (value: number) => value.toFixed(3);

export const getFormattedCurrency = (value: number, currency: string) => {
    if (!value && value !== 0) return;
    const formattedValue = formatNumber(value);

    if (currency === 'RUB') return formattedValue + ' ₽';
    return formattedValue;
};

export const getMeasurementUnit = (value: string): string => {
    switch (value) {
        case 'Quantity':
            return 'шт';
        case 'Liter':
            return 'л';
        case 'Kilogram':
            return 'кг';
        default:
            return value;
    }
};

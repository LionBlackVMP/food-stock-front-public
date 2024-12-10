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

export const formatNumber = (value: number) => value.toFixed(2);

export const getFormattedCurrency = (value: number, currency: string) => {
    if (value === undefined || value === null) return;

    const {locale, symbol} = (() => {
        switch (currency) {
            case 'RUB':
                return {locale: 'ru-RU', symbol: '₽'}; // Российский рубль
            case 'USD':
                return {locale: 'en-US', symbol: '$'}; // Доллар США
            case 'EUR':
                return {locale: 'de-DE', symbol: '€'}; // Евро
            case 'BYN':
                return {locale: 'be-BY', symbol: 'Br'}; // Белорусский рубль
            case 'KZT':
                return {locale: 'kk-KZ', symbol: '₸'}; // Казахский тенге
            case 'AED':
                return {locale: 'ar-AE', symbol: 'د.إ'}; // Дирхам ОАЭ
            default:
                return {locale: 'en-US', symbol: ''}; // Для остальных валют по умолчанию
        }
    })();

    const formattedValue = new Intl.NumberFormat(locale).format(value);

    return symbol ? `${formattedValue} ${symbol}` : formattedValue;
};

export const getLocalNumber = (value: number, currency: string) => {
    if (value === undefined || value === null) return;
    let locale;

    switch (currency) {
        case 'RUB':
            locale = 'ru-RU'; // Российский рубль
            break;
        case 'USD':
            locale = 'en-US'; // Доллар США
            break;
        case 'EUR':
            locale = 'de-DE'; // Евро
            break;
        case 'BYN':
            locale = 'be-BY'; // Белорусский рубль
            break;
        case 'KZT':
            locale = 'kk-KZ'; // Казахский тенге
            break;
        case 'AED':
            locale = 'ar-AE'; // Дирхам ОАЭ
            break;
        default:
            locale = 'en-US'; // Для остальных валют по умолчанию
    }

    return new Intl.NumberFormat(locale).format(value);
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

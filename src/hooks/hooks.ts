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

// const getCorrectText = (value: number, one: string, few: string, many: string): string => {
//     const lastDigit = value % 10;
//     const isTeen = Math.floor((value % 100) / 10) === 1;

//     if (value === 0) return '';
//     if (!isTeen) {
//         if (lastDigit === 1) return `${value} ${one}`;
//         if (lastDigit >= 2 && lastDigit <= 4) return `${value} ${few}`;
//     }
//     return `${value} ${many}`;
// };

// export const formatTimeToDaysAndHours = (seconds: number): string => {
//     const secondsInHour = 3600;
//     const secondsInDay = 86400;

//     const days = Math.floor(seconds / secondsInDay);
//     const hours = Math.floor((seconds % secondsInDay) / secondsInHour);

//     const daysText = getCorrectText(days, 'день', 'дня', 'дней');
//     const hoursText = getCorrectText(hours, 'час', 'часа', 'часов');

//     if (days > 0 && hours > 0) {
//         return `Осталось ${daysText} и ${hoursText}`;
//     } else if (days > 0) {
//         return `Осталось ${daysText}`;
//     } else if (hours > 0) {
//         return `Осталось ${hoursText}`;
//     } else {
//         return 'Осталось меньше часа';
//     }
// };

// export const setCloseProducts = (time: number): string => {
//     let query = '';
//     const lastDigit = time % 10;
//     const isTeen = Math.floor((time % 100) / 10) === 1;

//     if (time === 0) {
//         query = `Осталось меньше дня`;
//     } else if (!isTeen) {
//         if (lastDigit === 1) {
//             query = `Остался ${time} день`;
//         } else if (lastDigit >= 2 && lastDigit <= 4) {
//             query = `Осталось ${time} дня`;
//         } else {
//             query = `Осталось ${time} дней`;
//         }
//     } else {
//         query = `Осталось ${time} дней`;
//     }

//     return query;
// };

const getCorrectText = (value: number, one: string, few: string, many: string): string => {
    const lastDigit = value % 10;
    const isTeen = Math.floor((value % 100) / 10) === 1;

    if (value === 0) return '';
    if (!isTeen) {
        if (lastDigit === 1) return `Остался ${value} ${one}`;
        if (lastDigit >= 2 && lastDigit <= 4) return `Осталось ${value} ${few}`;
    }
    return `Осталось ${value} ${many}`;
};

const getRemainingTimeText = (
    days: number,
    hours: number,
    daysText: string,
    hoursText: string,
): string => {
    const hoursShortText = hoursText.split(' ');
    hoursShortText.splice(0, 1).join();

    if (days > 0 && hours > 0) {
        return ` ${daysText} и ${hoursShortText.join(' ')}`;
    } else if (days > 0) {
        return ` ${daysText}`;
    } else if (hours > 0) {
        return ` ${hoursText}`;
    } else {
        return ' меньше часа';
    }
};

export const setCloseProducts = (time: number): string => {
    if (time === 0) {
        return 'Осталось меньше дня';
    }
    return getCorrectText(time, 'день', 'дня', 'дней');
};

export const formatTimeToDaysAndHours = (seconds: number): string => {
    const secondsInHour = 3600;
    const secondsInDay = 86400;

    const days = Math.floor(seconds / secondsInDay);
    const hours = Math.floor((seconds % secondsInDay) / secondsInHour);

    const daysText = getCorrectText(days, 'день', 'дня', 'дней');
    const hoursText = getCorrectText(hours, 'час', 'часа', 'часов');

    return getRemainingTimeText(days, hours, daysText, hoursText);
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

export const setColor = (daysLeft: number) => {
    let color = '';

    if (daysLeft < 2) {
        color = '#e5325d'; // Красный
    } else if (daysLeft >= 2 && daysLeft < 5) {
        color = '#FFC56C'; // Желтый
    }

    return color;
};

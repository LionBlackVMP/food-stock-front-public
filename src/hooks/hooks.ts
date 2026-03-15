import { useDispatch } from "react-redux";
import type { AppDispatch } from "@/redux/store";
import { ActionCreatorWithPayload } from "@reduxjs/toolkit";
import { PaginationState } from "@/redux/slices/commonTables/tableSlice";
import moment from "moment";
import debounce from "lodash.debounce";
import { useEffect, useRef } from "react";

export const useAppDispatch = () => useDispatch<AppDispatch>();

export const sleep = (ms: number) => new Promise((res) => setTimeout(res, ms));

export const setEndedProducts = (time: string): string => {
  const endTime = moment(time, "DD-MM-YYYY HH:mm:ss");
  const now = moment();
  const diffInDays = now.diff(endTime, "days");
  const lastDigit = diffInDays % 10;
  const isTeen = Math.floor((diffInDays % 100) / 10) === 1;

  if (diffInDays < 1) {
    return `В стопе менее суток`;
  }

  if (!isTeen) {
    if (lastDigit === 1) return `В стопе ${diffInDays} день`;

    if (lastDigit >= 2 && lastDigit <= 4) return `В стопе ${diffInDays} дня`;
  }

  return `В стопе ${diffInDays} дней`;
};

const getCorrectText = (
  value: number,
  one: string,
  few: string,
  many: string,
  text = false,
): string => {
  const lastDigit = value % 10;
  const isTeen = Math.floor((value % 100) / 10) === 1;

  if (value === 0) return "";
  if (!isTeen) {
    if (lastDigit === 1)
      return `${!text ? "Остался" : "Хватит на"} ${value} ${one}`;
    if (lastDigit >= 2 && lastDigit <= 4)
      return `${!text ? "Осталось" : "Хватит на"} ${value} ${few}`;
  }
  return `${!text ? "Осталось" : "Хватит на"} ${value} ${many}`;
};

export const getRemainingTimeText = (
  days: number,
  hours: number,
  daysText: string,
  hoursText: string,
): string => {
  const hoursShortText = hoursText.split(" ");
  hoursShortText.splice(0, 1).join();

  if (days > 0 && hours > 0) {
    return ` ${daysText} и ${hoursShortText.join(" ")}`;
  } else if (days > 0) {
    return ` ${daysText}`;
  } else if (hours > 0) {
    return ` ${hoursText}`;
  } else {
    return " меньше часа";
  }
};

export const setCloseProducts = (time: number, text = false): string => {
  if (time === 0) {
    return text ? "Закончится сегодня" : "Осталось меньше дня";
  }

  return getCorrectText(time, "день", "дня", "дней", text);
};

export const formatTimeToDaysAndHours = (seconds: number): string => {
  const secondsInHour = 3600;
  const secondsInDay = 86400;

  const days = Math.floor(seconds / secondsInDay);
  const hours = Math.floor((seconds % secondsInDay) / secondsInHour);

  const daysText = getCorrectText(days, "день", "дня", "дней");
  const hoursText = getCorrectText(hours, "час", "часа", "часов");

  return getRemainingTimeText(days, hours, daysText, hoursText);
};

export const formatNumber = (value: number) => value.toFixed(2);

export const getFormattedCurrency = (value: number, currency: string) => {
  if (value === undefined || value === null) return;

  const { locale, symbol } = (() => {
    switch (currency) {
      case "RUB":
        return { locale: "ru-RU", symbol: "₽" }; // Российский рубль
      case "USD":
        return { locale: "en-US", symbol: "$" }; // Доллар США
      case "EUR":
        return { locale: "de-DE", symbol: "€" }; // Евро
      case "BYN":
        return { locale: "be-BY", symbol: "Br" }; // Белорусский рубль
      case "KZT":
        return { locale: "kk-KZ", symbol: "₸" }; // Казахский тенге
      case "AED":
        return { locale: "ar-AE", symbol: "د.إ" }; // Дирхам ОАЭ
      default:
        return { locale: "en-US", symbol: "" }; // Для остальных валют по умолчанию
    }
  })();

  const formattedValue = new Intl.NumberFormat(locale).format(value);

  return symbol ? `${formattedValue} ${symbol}` : formattedValue;
};

export const getLocalNumber = (value: number, currency: string) => {
  if (value === undefined || value === null) return;
  let locale;

  switch (currency) {
    case "RUB":
      locale = "ru-RU"; // Российский рубль
      break;
    case "USD":
      locale = "en-US"; // Доллар США
      break;
    case "EUR":
      locale = "de-DE"; // Евро
      break;
    case "BYN":
      locale = "be-BY"; // Белорусский рубль
      break;
    case "KZT":
      locale = "kk-KZ"; // Казахский тенге
      break;
    case "AED":
      locale = "ar-AE"; // Дирхам ОАЭ
      break;
    default:
      locale = "en-US"; // Для остальных валют по умолчанию
  }

  return new Intl.NumberFormat(locale).format(value);
};

export const getMeasurementUnit = (value: string): string => {
  switch (value) {
    case "Quantity":
      return "шт";
    case "Liter":
      return "л";
    case "Kilogram":
      return "кг";
    case "Meter":
      return "м";
    default:
      return value;
  }
};

export const setColor = (daysLeft: number) => {
  let color = "";

  if (daysLeft < 2) {
    color = "#e5325d"; // Красный
  } else if (daysLeft >= 2 && daysLeft < 5) {
    color = "#FFC56C"; // Желтый
  }

  return color;
};

export const removeSecondsFromDate = (dateString: string): string => {
  const date = moment(dateString, "DD-MM-YYYY HH:mm:ss");

  return date.format("DD-MM-YYYY HH:mm");
};

export const getSortedData = (
  columnKey: string | number | symbol,
  order: string,
  data: any[],
) => {
  const sortedData = [...data].sort((a, b) => {
    const aValue = a[columnKey];
    const bValue = b[columnKey];

    if (typeof aValue === "number" && typeof bValue === "number") {
      return order === "asc" ? aValue - bValue : bValue - aValue;
    }

    if (typeof aValue === "string" && typeof bValue === "string") {
      return order === "asc"
        ? aValue.localeCompare(bValue)
        : bValue.localeCompare(aValue);
    }

    if (typeof aValue === "boolean" && typeof bValue === "boolean") {
      return order === "asc"
        ? Number(aValue) - Number(bValue)
        : Number(bValue) - Number(aValue);
    }

    return 0;
  });

  return sortedData;
};

export const getPageUrl = (id: string) => {
  const url = window.location.href;
  const regex = new RegExp(`/unit/${id}/([^/]+)`);
  return url.match(regex)?.[1] ?? "";
};

interface UseResizeProps {
  pagination: any;
  filteredData: any[];
  setPagination: any;
  dispatch: AppDispatch;
  rowHeight?: number;
  setPageSize: (size: number) => any; // Функция, а не void!
}

export const useResizeHandler = ({
  pagination,
  filteredData,
  setPagination,
  dispatch,
  rowHeight = 41,
  setPageSize,
}: UseResizeProps) => {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const descriptionRef = useRef<HTMLDivElement | null>(null);
  const bottomRef = useRef<HTMLDivElement | null>(null);

  const handleResize = () => {
    if (cardRef.current && descriptionRef.current && bottomRef.current) {
      const cardHeight = cardRef.current.getBoundingClientRect().height;
      const bottomHeight = bottomRef.current.getBoundingClientRect().height;
      const descriptionHeight =
        descriptionRef.current.getBoundingClientRect().height;

      const availableHeight =
        cardHeight - bottomHeight - descriptionHeight - 70;
      resizeChanged(
        pagination,
        filteredData,
        setPagination,
        dispatch,
        rowHeight,
        availableHeight,
      );
    }
  };

  useEffect(() => {
    const debouncedResizeHandler = debounce(handleResize, 200);

    debouncedResizeHandler(); // Запуск при монтировании
    window.addEventListener("resize", debouncedResizeHandler);

    return () => {
      window.removeEventListener("resize", debouncedResizeHandler);
      debouncedResizeHandler.cancel();
    };
  }, [pagination]);

  useEffect(() => {
    if (cardRef.current && descriptionRef.current && bottomRef.current) {
      const currentHeight = cardRef.current.getBoundingClientRect().height;
      const bottomHeight = bottomRef.current.getBoundingClientRect().height;
      const descriptionHeight =
        descriptionRef.current.getBoundingClientRect().height;

      const availableHeight =
        currentHeight - 20 - bottomHeight - descriptionHeight - 50;

      dispatch(setPageSize(availableHeight));
    }
  }, [cardRef, descriptionRef, bottomRef]);
  return { cardRef, descriptionRef, bottomRef };
};
// Функция для расчета количества строк на странице в зависимости от высоты окна
export const calculatePageSize = (
  rowHeight: number,
  availableHeight?: number,
) => {
  if (availableHeight) {
    return Math.floor(availableHeight / rowHeight);
  } else {
    let windowHeight = window.innerHeight;
    const minHeight = 500;

    if (windowHeight < minHeight) {
      windowHeight = 500;
    }

    let vh = 60;

    if (windowHeight > 1000) {
      vh = 65;
    }
    if (windowHeight < 720) {
      vh = 55;
    }

    const containerHeight = (windowHeight * vh) / 100; // Высота контейнера (vh)
    return Math.floor(containerHeight / rowHeight); // Количество строк, которые помещаются
  }
};

export const resizeChanged = <T extends PaginationState>(
  pagination: T,
  filteredData: any[],
  setPagination: ActionCreatorWithPayload<T, string>,
  dispatch: AppDispatch,
  rowHeight = 40,
  availableHeight: number,
) => {
  const pageSize = calculatePageSize(rowHeight, availableHeight);
  const startIndex = (pagination.page - 1) * pageSize;

  // Рассчитываем максимальную страницу
  const maxPage = Math.ceil(filteredData.length / pageSize);

  // Если текущая страница больше максимальной, устанавливаем последнюю страницу
  if (pagination.page > maxPage) {
    dispatch(
      setPagination({
        ...pagination,
        page: maxPage, // Переходим на последнюю страницу
        pageSize, // Обновляем pageSize
      }),
    );
  } else {
    // Проверяем, если текущая страница выходит за пределы данных после изменения pageSize
    if (startIndex >= filteredData.length && pagination.page > 1) {
      // Переходим на предыдущую страницу, если текущая недоступна
      dispatch(
        setPagination({
          ...pagination,
          page: pagination.page - 1, // Переходим на предыдущую страницу
          pageSize, // Обновляем pageSize
        }),
      );
    } else {
      // Обновляем только pageSize, если текущая страница доступна
      dispatch(
        setPagination({
          ...pagination,
          pageSize, // Обновляем только pageSize
        }),
      );
    }
  }

  // Если данных нет на текущей странице, переходим на первую доступную страницу
  if (filteredData.length === 0) {
    dispatch(
      setPagination({
        ...pagination,
        page: 1, // Переходим на первую страницу, если данных нет
        pageSize, // Обновляем pageSize
      }),
    );
  }
};

export const formatPhoneNumber = (phone: string): string => {
  const digits = phone.replace(/\D+/g, "");
  const formatted = digits.replace(/^8/, "7");
  return formatted.replace(
    /^7(\d{3})(\d{3})(\d{2})(\d{2})$/,
    "+7 ($1) $2-$3-$4",
  );
};

export const getDays = () => {
  return [
    {
      id: "0",
      day: "Понедельник",
      start_time: "",
      end_time: "",
      selected: false,
    },
    { id: "1", day: "Вторник", start_time: "", end_time: "", selected: false },
    { id: "2", day: "Среда", start_time: "", end_time: "", selected: false },
    { id: "3", day: "Четверг", start_time: "", end_time: "", selected: false },
    { id: "4", day: "Пятница", start_time: "", end_time: "", selected: false },
    { id: "5", day: "Суббота", start_time: "", end_time: "", selected: false },
    {
      id: "6",
      day: "Воскресенье",
      start_time: "",
      end_time: "",
      selected: false,
    },
  ];
};

export const getAlertTheme = (type: number) => {
  switch (type) {
    case 0:
      return "info";
    case 1:
      return "success";
    case 2:
      return "warning";
    case 3:
      return "danger";
    default:
      return "normal";
  }
};

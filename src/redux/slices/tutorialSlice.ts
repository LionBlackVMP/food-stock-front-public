import { PayloadAction, createSlice } from "@reduxjs/toolkit";

interface Tab {
  label: string;
  value: string;
}

const tabs: Tab[] = [
  {
    label: "Обучение: Знакомство с возможностями сервиса Flow Control",
    value: "0",
  },
  {
    label: "Страница подразделения",
    value: "1",
  },
  {
    label: "Поиск у соседей",
    value: "2",
  },
  {
    label: "Переключение между подразделениями",
    value: "3",
  },
  {
    label: "Склад сети",
    value: "4",
  },
  {
    label: "Помощник заказа поставки",
    value: "5",
  },
  {
    label: "Последние приходы",
    value: "6",
  },
  {
    label: "Складские остатки",
    value: "7",
  },
  {
    label: "Последние ревизии",
    value: "8",
  },
  {
    label: "Калькулятор заказа",
    value: "9",
  },
  {
    label: "График поставок и ревизий",
    value: "10",
  },
  {
    label: "Добавление поставщиков",
    value: "11",
  },
  {
    label: "Настройка ревизий",
    value: "12",
  },
  {
    label: "Заключение",
    value: "13",
  },
];

const initialState = {
  isOpen: false,
  tabs,
  activeTab: "0",
};

const tutorialSlice = createSlice({
  name: "tutorial",
  initialState,
  reducers: {
    toggleTutorial: (state, action: PayloadAction<boolean>) => {
      state.isOpen = action.payload;
    },
    setActiveTab: (state, action: PayloadAction<string>) => {
      state.activeTab = action.payload;
    },
  },
});

export const { toggleTutorial, setActiveTab } = tutorialSlice.actions;

export default tutorialSlice.reducer;

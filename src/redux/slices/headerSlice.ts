import { PayloadAction, createSlice } from "@reduxjs/toolkit";

interface Tab {
  label: string;
  route?: string;
  value: string;
  blank?: string;
}

interface TabState {
  activeTab: string;
  tabs: Tab[];
}
const tabs: Tab[] = [
  {
    label: "Страница подразделения",
    route: "/",
    value: "",
  },
  {
    label: "Склад сети",
    route: "/clustersearch",
    value: "clustersearch",
  },
  {
    label: "Ближайшие поставки",
    route: "/upcomingdeliveries",
    value: "upcomingdeliveries",
  },
  {
    label: "Помощник заказа поставки",
    route: "/orderhelper",
    value: "orderhelper",
  },
  {
    label: "Последние приходы",
    route: "/recentarrivals",
    value: "recentarrivals",
  },
  {
    label: "Складские остатки",
    route: "/stockoverview",
    value: "stockoverview",
  },
  {
    label: "Последние ревизии",
    route: "/revisions",
    value: "revisions",
  },
  {
    label: "Калькулятор заказа",
    value: "calculator",
    blank:
      "https://officemanager.dodopizza.ru/OfficeManager/StockDeliveryCalculation",
  },
  {
    label: "График поставок и ревизий",
    route: "/settings",
    value: "settings",
  },
];
const initialState: TabState = {
  activeTab: "",
  tabs,
};

const headerSlice = createSlice({
  name: "header",
  initialState,
  reducers: {
    setActiveTab: (state, action: PayloadAction<string>) => {
      state.activeTab = action.payload;
    },
  },
});

export const { setActiveTab } = headerSlice.actions;
export default headerSlice.reducer;

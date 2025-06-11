import { deleteTutorialAlert } from "@/api/auth";
import { PayloadAction, createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import {
  defaultModalReducers,
  initState,
} from "@/redux/slices/modalSlices/modalSlice";

interface Tab {
  label: string;
  value: string;
}

const tabs: Tab[] = [
  {
    label: "Краткий гайд",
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
    label: "Список подразделений",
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
    label: "График поставок и ревизий",
    value: "9",
  },
  {
    label: "Добавление поставщиков",
    value: "10",
  },
  {
    label: "Настройка ревизий",
    value: "11",
  },
  {
    label: "Заключение",
    value: "12",
  },
];

export const removeTutorialAlert = createAsyncThunk(
  "tutorial/removeTutorialAlert",
  async () => {
    await deleteTutorialAlert();
  },
);

const initialState = {
  ...initState,
  tabs,
  activeTab: "0",
  endedTutorial: false,
};

const tutorialSlice = createSlice({
  name: "tutorial",
  initialState,
  reducers: {
    ...defaultModalReducers,
    setActiveTab: (state, action: PayloadAction<string>) => {
      state.activeTab = action.payload;
    },
    setEndedTutorial: (state, action: PayloadAction<boolean>) => {
      state.endedTutorial = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(removeTutorialAlert.fulfilled, (state) => {
      state.endedTutorial = true;
    });
  },
});

export const { toggleModal, setActiveTab, setEndedTutorial } =
  tutorialSlice.actions;

export default tutorialSlice.reducer;

import { PayloadAction, createSlice } from "@reduxjs/toolkit";
import {
  defaultModalReducers,
  initState,
} from "@/redux/slices/modalSlices/modalSlice";

const initialState = {
  ...initState,
  OsState: 0,
};

const welcomeSlice = createSlice({
  name: "welcome",
  initialState: initialState,
  reducers: {
    ...defaultModalReducers,
    setOsState: (state, action: PayloadAction<number>) => {
      state.OsState = action.payload;
      if ([0, 2].includes(action.payload)) state.isOpen = true;
    },
  },
});

export const { toggleModal, setOsState } = welcomeSlice.actions;

export default welcomeSlice.reducer;

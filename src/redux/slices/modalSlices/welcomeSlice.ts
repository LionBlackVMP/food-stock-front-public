import { PayloadAction, createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import {
  defaultModalReducers,
  initState,
} from "@/redux/slices/modalSlices/modalSlice";
import { putOsState } from "@/api/auth";

const initialState = {
  ...initState,
  OsState: 3,
};

export const changeOsState = createAsyncThunk(
  "welcome/changeOsState",
  async (os: number) => {
    if (os === 0) await putOsState(1);
    if (os === 2) await putOsState(3);
  },
);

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

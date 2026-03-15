import { changeTheme } from "@/mocks/api/auth";
import { PayloadAction, createAsyncThunk, createSlice } from "@reduxjs/toolkit";

const DARK = "dark";
const LIGHT = "light";

type WrapperState = {
  theme: "dark" | "light";
};

export const updateThemeOnServer = createAsyncThunk(
  "wrapper/updateTheme",
  async (theme: "dark" | "light") => {
    await changeTheme(theme);
    return theme;
  },
);

const initialState: WrapperState = {
  theme: "dark",
};

export const wrapperSlice = createSlice({
  name: "wrapper",
  initialState,
  reducers: {
    toggleTheme: (state) => {
      state.theme = state.theme === DARK ? LIGHT : DARK;
    },
    setTheme: (state, action: PayloadAction<"dark" | "light">) => {
      state.theme = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(updateThemeOnServer.fulfilled, (state, action) => {
      state.theme = action.payload;
    });
  },
});

export const { toggleTheme, setTheme } = wrapperSlice.actions;

export default wrapperSlice.reducer;

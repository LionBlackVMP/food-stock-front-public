import { PayloadAction, createSlice } from "@reduxjs/toolkit";
import {
  defaultModalReducers,
  initState,
} from "@/redux/slices/modalSlices/modalSlice";

const initialState = {
  ...initState,
  feedbackFormLoading: false,
};

const feedbackSlice = createSlice({
  name: "feedback",
  initialState: initialState,
  reducers: {
    ...defaultModalReducers,
    setFeedbackFormLoading: (state, action: PayloadAction<boolean>) => {
      state.feedbackFormLoading = action.payload;
    },
  },
});

export const { toggleModal, setFeedbackFormLoading } = feedbackSlice.actions;

export default feedbackSlice.reducer;

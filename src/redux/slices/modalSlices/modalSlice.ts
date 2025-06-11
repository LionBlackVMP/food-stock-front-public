import { PayloadAction } from "@reduxjs/toolkit";

export const initState = {
  isOpen: false,
};

export const defaultModalReducers = {
  toggleModal: (state: { isOpen: boolean }, action: PayloadAction<boolean>) => {
    state.isOpen = action.payload;
  },
};

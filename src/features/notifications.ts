import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

type Notifications = {
  message: string;
};

const initialState: Notifications = {
  message: "",
};

const notifications = createSlice({
  name: "notifications",
  initialState,
  reducers: {
    showMessage: (state, action: PayloadAction<string>) => {
      state.message = action.payload;
    },
    clearMessage: (state) => {
      state.message = "";
    },
  },
});

export const { showMessage, clearMessage } = notifications.actions;

export default notifications.reducer;

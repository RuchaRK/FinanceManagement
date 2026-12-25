import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

type TransactionFilters = {
  status: string;
  category: string;
  dateFrom: string;
  dateTo: string;
};

const initialState: TransactionFilters = {
  status: "",
  category: "",
  dateFrom: "",
  dateTo: "",
};

const transactionFilters = createSlice({
  name: "transactionFilter",
  initialState,
  reducers: {
    setStatus: (state, action: PayloadAction<string>) => {
      state.status = action.payload;
    },
    setCategory: (state, action: PayloadAction<string>) => {
      state.category = action.payload;
    },
    setDateFrom: (state, action: PayloadAction<string>) => {
      state.dateFrom = action.payload;
    },
    setDateTo: (state, action: PayloadAction<string>) => {
      state.dateTo = action.payload;
    },
  },
});

export const { setStatus, setCategory, setDateFrom, setDateTo } =
  transactionFilters.actions;

export default transactionFilters.reducer;

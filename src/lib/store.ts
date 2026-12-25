import { configureStore } from "@reduxjs/toolkit";
import uiReducer from "../features/ui/uiSlice";
import transactionFiltersReducer from "../features/transactionFilters";

export const store = configureStore({
  reducer: {
    ui: uiReducer,
    transactionFilter: transactionFiltersReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

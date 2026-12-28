import { configureStore } from "@reduxjs/toolkit";
import uiReducer from "../features/ui/uiSlice";
import transactionFiltersReducer from "../features/transactionFilters";
import notificationsReducer from "../features/notifications";

export const store = configureStore({
  reducer: {
    ui: uiReducer,
    transactionFilter: transactionFiltersReducer,
    notify: notificationsReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

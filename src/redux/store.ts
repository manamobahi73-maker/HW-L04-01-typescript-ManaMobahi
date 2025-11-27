import { configureStore } from "@reduxjs/toolkit";
import { TransactionSlice } from "./Slices/transactionSlice";

export const store = configureStore({
  reducer: {
    transaction: TransactionSlice.reducer,
  },
});

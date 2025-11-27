import { createSlice } from "@reduxjs/toolkit";
import type { TransactionProps } from "../../components/TransactionRow/transactionRowType";

const getInitialState = (): TransactionProps[] => {
  try {
    const stored = localStorage.getItem("transactions");
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
};

export const TransactionSlice = createSlice({
  name: "transaction",
  initialState: getInitialState(),
  reducers: {
    addTransaction(state, action) {
      state.push(action.payload);
    },
    removeTransaction(state, action) {
      return state.filter((item) => item.id !== action.payload);
    },
  },
});

export const TransactionActions = TransactionSlice.actions;

import { useDispatch, useSelector } from "react-redux";
import { useState } from "react";
import TransActionTabs from "../TransActionTabs";
import TransactionRow from "../TransactionRow";
import type { TransactionProps } from "../TransactionRow/transactionRowType";
import { TransactionActions } from "../../redux/Slices/transactionSlice";

type TabValue = "all" | "income" | "expense";

const TransactionList = () => {
  const transactions = useSelector(
    (state: { transaction: TransactionProps[] }) => state.transaction
  );
  const [selectedTab, setSelectedTab] = useState<TabValue>("all");
  const dispatch = useDispatch();

  const onDelete = (itemId: string) => () => {
    dispatch(TransactionActions.removeTransaction(itemId));
  };

  const filteredTransactions = transactions?.filter((item) => {
    if (selectedTab === "all") return true;
    return item.type === selectedTab;
  });

  return (
    <div className="w-full max-w-3xl rounded-2xl overflow-hidden shadow-lg">
      <div className="bg-white/10 backdrop-blur-lg p-4 border-b border-white/10">
        <TransActionTabs
          value={selectedTab}
          onChange={(_, newValue) => {
            setSelectedTab(newValue as TabValue);
          }}
        />
      </div>
      <div className="flex flex-col gap-2 bg-white/5 backdrop-blur-md p-4">
        {filteredTransactions?.map((item) => (
          <TransactionRow
            key={item.id}
            {...item}
            onDelete={onDelete(item.id)}
          />
        ))}
      </div>
    </div>
  );
};

export default TransactionList;

import { useSelector } from "react-redux";
import TotalCard from "../TotalCard/TotalCard";
import type { TransactionProps } from "../TransactionRow/transactionRowType";

const TotalCards = () => {
  const transactions = useSelector(
    (state: { transaction: TransactionProps[] }) => state.transaction
  );
  const totalCalculate = (type: TransactionProps["type"]) => {
    if (!transactions) return 0;
    if (type === "income") {
      return transactions
        .filter((item) => item.type === "income")
        .reduce((acc, item) => acc + item.amount, 0);
    } else if (type === "expense") {
      return transactions
        .filter((item) => item.type === "expense")
        .reduce((acc, item) => acc + item.amount, 0);
    }
    return 0;
  };
  const totalIncome = totalCalculate("income");
  const totalExpense = totalCalculate("expense");
  const netBalance = totalIncome - totalExpense;

  return (
    <div className="w-full flex flex-col md:flex-row gap-3 md:gap-4 items-stretch">
      <TotalCard
        title="Total Income"
        amount={totalIncome}
        icon=""
        bgColor="rgba(34, 197, 94, 0.25)"
        textColor="#22c55e"
      />
      <TotalCard
        title="Total Expenses"
        amount={totalExpense}
        icon=""
        bgColor="rgba(239, 68, 68, 0.25)"
        textColor="#ef4444"
      />
      <TotalCard
        title="Net Balance"
        amount={netBalance}
        icon=""
        bgColor="rgba(59, 130, 246, 0.25)"
        textColor="#3b82f6"
      />
    </div>
  );
};

export default TotalCards;

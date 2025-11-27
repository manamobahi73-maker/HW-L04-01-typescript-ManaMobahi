import TotalCards from "../../components/TotalCards";
import EntryForm from "../../components/EntryForm";
import TransactionList from "../../components/TransactionList";
import { useSelector } from "react-redux";
import type { TransactionProps } from "../../components/TransactionRow/transactionRowType";
import { useEffect } from "react";

const DashboardPage = () => {
  const transactions = useSelector(
    (state: { transaction: TransactionProps[] }) => state.transaction
  );

  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [transactions]);

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-950 via-purple-900 to-black p-4 md:p-8 flex items-center justify-center">
      <div className="flex flex-col gap-6 md:gap-14 w-full max-w-7xl">
        <TotalCards />
        <div className="flex flex-col lg:flex-row w-full justify-between items-start gap-6">
          <EntryForm />
          <TransactionList />
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;

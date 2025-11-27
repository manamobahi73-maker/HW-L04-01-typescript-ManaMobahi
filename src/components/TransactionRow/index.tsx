import type { TransactionRowProps } from "./transactionRowType";

const TransactionRow = ({
  id,
  title,
  date,
  category,
  amount,
  type,
  onDelete,
}: TransactionRowProps) => {
  return (
    <div className="flex justify-between items-center p-4 w-full bg-white/10 backdrop-blur-md rounded-xl border border-white/10 hover:bg-white/15 transition-all">
      <div className="flex gap-3 items-center flex-1 min-w-0">
        <div
          className="w-3 h-3 rounded shrink-0"
          style={{
            backgroundColor:
              type === "expense"
                ? "rgba(239, 68, 68, 0.6)"
                : "rgba(34, 197, 94, 0.6)",
          }}
        ></div>
        <div className="min-w-0">
          <p className="text-white font-semibold truncate">{title}</p>
          <div className="flex gap-3 text-xs text-white/60">
            <span>{category}</span>
            <span>{date}</span>
          </div>
        </div>
      </div>
      <div className="flex gap-3 items-center shrink-0">
        <span
          className={`text-lg font-bold ${
            type === "expense" ? "text-red-400" : "text-green-400"
          }`}
        >
          {type === "expense" ? "-" : "+"}${amount.toFixed(2)}
        </span>
        <button
          onClick={() => {
            onDelete(Number(id));
          }}
          className="p-1.5 hover:bg-red-500/20 rounded-lg transition-colors text-red-400 hover:text-red-300"
          title="Delete transaction"
        >
          🗑️
        </button>
      </div>
    </div>
  );
};

export default TransactionRow;

export interface TransactionProps {
  id: string;
  title: string;
  amount: number;
  date: string;
  category: string;
  type: "income" | "expense";
}

export interface TransactionRowProps extends TransactionProps {
  onDelete: (id?: number) => void;
}

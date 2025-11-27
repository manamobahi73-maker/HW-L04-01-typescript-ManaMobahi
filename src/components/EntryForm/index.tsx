import { useForm, Controller } from "react-hook-form";
import MainButton from "../MainButton";
import TextInput from "../TextInput";
import CategorySelect from "../CategorySelect";
import { useState } from "react";
import type { TransactionProps } from "../TransactionRow/transactionRowType";
import { useDispatch } from "react-redux";
import { TransactionActions } from "../../redux/Slices/transactionSlice";

const generateId = () => Date.now().toString();

const EntryForm = () => {
  const { control, handleSubmit } = useForm({
    defaultValues: {
      id: "",
      title: "",
      amount: 0,
      date: "",
      category: "",
      type: "expense" as const,
    },
  });
  const dispatch = useDispatch();
  const [type, setType] = useState<TransactionProps["type"]>("expense");
  const [category, setCategory] = useState("");
  const onSubmit = (data: TransactionProps) => {
    console.log("new item added");

    const newTransaction: TransactionProps = {
      id: generateId(),
      title: data.title,
      type,
      amount: Number(data.amount),
      date: data.date,
      category,
    };
    dispatch(TransactionActions.addTransaction(newTransaction));
    console.log("newTransaction", newTransaction);
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-4 p-4 md:p-6 rounded-2xl bg-white/10 backdrop-blur-lg shadow-lg w-full max-w-sm"
    >
      <h1 className="text-2xl font-bold text-white flex items-center gap-2 pb-4">
        <span className="text-pink-400 text-3xl">+</span> Add New Transaction
      </h1>
      <p className="text-sm font-semibold uppercase tracking-wider text-white/70">
        Transaction Type
      </p>
      <div className="flex gap-3 items-center">
        <MainButton
          title="Expense"
          color="error"
          isSelected={type === "expense"}
          onClick={() => {
            setType("expense");
          }}
          icon="↓"
        />
        <MainButton
          title="Income"
          color="success"
          isSelected={type === "income"}
          onClick={() => {
            setType("income");
          }}
          icon="↑"
        />
      </div>
      <Controller
        control={control}
        name="title"
        render={({ field }) => (
          <TextInput {...field} label="Title" type="text" />
        )}
      />
      <Controller
        control={control}
        name="amount"
        render={({ field }) => (
          <TextInput {...field} label="Amount" type="number" />
        )}
      />
      <CategorySelect
        category={category}
        onCategoryChange={(e) => setCategory(e.target.value)}
      />
      <Controller
        control={control}
        name="date"
        render={({ field }) => <TextInput {...field} label="" type="date" />}
      />
      <MainButton title="Add new item" color="primary" type="submit" />
    </form>
  );
};

export default EntryForm;

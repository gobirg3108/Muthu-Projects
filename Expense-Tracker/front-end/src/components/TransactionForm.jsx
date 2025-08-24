import { useState, useContext } from "react";
import { TransactionContext } from "../context/TransactionContext";

const TransactionForm = () => {
  const { addTransaction } = useContext(TransactionContext);
  const [text, setText] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("income");

  const submit = (e) => {
    e.preventDefault();
    addTransaction(text, Number(amount), type);
    setText("");
    setAmount("");
  };

  return (
    <form onSubmit={submit}>
      <input
        placeholder="Text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        required
      />
      <input
        type="number"
        placeholder="Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        required
      />
      <select value={type} onChange={(e) => setType(e.target.value)}>
        <option value="income">Income</option>
        <option value="expense">Expense</option>
      </select>
      <button type="submit">Add</button>
    </form>
  );
};

export default TransactionForm;

import { useContext } from "react";
import { TransactionContext } from "../context/TransactionContext";

const TransactionList = () => {
  const { transactions, deleteTransaction } = useContext(TransactionContext);

  return (
    <ul>
      {transactions.map((t) => (
        <li key={t._id}>
          {t.text} - ₹{t.amount} ({t.type})
          <button onClick={() => deleteTransaction(t._id)}>❌</button>
        </li>
      ))}
    </ul>
  );
};

export default TransactionList;

import TransactionForm from "../components/TransactionForm";
import TransactionList from "../components/TransactionList";
import { useContext } from "react";
import { TransactionContext } from "../context/TransactionContext";
import { AuthContext } from "../context/AuthContext";

const Dashboard = () => {
  const { transactions } = useContext(TransactionContext);
  const { user, logout } = useContext(AuthContext);

  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((acc, t) => acc + t.amount, 0);
  const expense = transactions
    .filter((t) => t.type === "expense")
    .reduce((acc, t) => acc + t.amount, 0);

  return (
    <div>
      <h2>Welcome, {user.name}</h2>
      <button
        onClick={logout}
        style={{
          backgroundColor: "#e74c3c",
          color: "white",
          border: "none",
          padding: "8px 15px",
          borderRadius: "5px",
          cursor: "pointer",
          marginBottom: "20px",
        }}
      >
        Logout
      </button>

      <h3>Balance: ₹{income - expense}</h3>
      <h4>
        Income: ₹{income} | Expense: ₹{expense}
      </h4>

      <TransactionForm />
      <TransactionList />
    </div>
  );
};

export default Dashboard;

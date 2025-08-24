import { createContext, useState, useEffect, useContext } from "react";
import API from "../utils/api";
import { AuthContext } from "./AuthContext";

export const TransactionContext = createContext();

export const TransactionProvider = ({ children }) => {
  const { user } = useContext(AuthContext);
  const [transactions, setTransactions] = useState([]);

  const fetchTransactions = async () => {
    if (!user) return;
    try {
      const { data } = await API.get("/transactions");
      setTransactions(data);
    } catch (error) {
      console.log(error);
    }
  };

  const addTransaction = async (text, amount, type) => {
    if (!user) return;
    await API.post("/transactions", { text, amount, type });
    fetchTransactions();
  };

  const deleteTransaction = async (id) => {
    if (!user) return;
    await API.delete(`/transactions/${id}`);
    fetchTransactions();
  };

  useEffect(() => {
    fetchTransactions();
  }, [user]);

  return (
    <TransactionContext.Provider
      value={{ transactions, addTransaction, deleteTransaction }}
    >
      {children}
    </TransactionContext.Provider>
  );
};

import { AuthProvider, AuthContext } from "./context/AuthContext";
import { TransactionProvider } from "./context/TransactionContext";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import { useContext } from "react";

function AppContent() {
  const { user } = useContext(AuthContext);
  return user ? <Dashboard /> : <Login />;
}

function App() {
  return (
    <AuthProvider>
      <TransactionProvider>
        <AppContent />
      </TransactionProvider>
    </AuthProvider>
  );
}

export default App;

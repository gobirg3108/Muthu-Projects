import { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";

const Login = () => {
  const { login, register, user } = useContext(AuthContext);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [isRegister, setIsRegister] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isRegister) {
      await register(name, email, password);
      setIsRegister(false);
    } else {
      await login(email, password);
    }
  };

  if (user) return <h2>Logged in as {user.name}</h2>;

  return (
    <form onSubmit={handleSubmit}>
      {isRegister && (
        <input
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
      )}
      <input
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />
      <button type="submit">{isRegister ? "Register" : "Login"}</button>
      <p
        onClick={() => setIsRegister(!isRegister)}
        style={{ cursor: "pointer" }}
      >
        {isRegister
          ? "Already have account? Login"
          : "Don't have account? Register"}
      </p>
    </form>
  );
};

export default Login;

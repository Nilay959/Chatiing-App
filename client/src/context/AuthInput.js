import { useContext, useState } from "react";
import { AuthContext } from "./AuthContext";
import AuthInput from "./AuthInput";

const AuthCard = () => {
  const { login } = useContext(AuthContext);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const submitHandler = (e) => {
    e.preventDefault();
    login(email, password);
  };

  return (
    <form onSubmit={submitHandler} style={{ width: "300px", margin: "auto" }}>
      <h2>Login</h2>

      <AuthInput
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <AuthInput
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button type="submit" style={{ padding: "10px", width: "100%" }}>
        Login
      </button>
    </form>
  );
};

export default AuthCard;

import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import api from "../api/axios";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useAuth();
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

const handleSubmit = async (e) => {
  e.preventDefault();
  setLoading(true);

  try {
    const res = await api.post("/login", { email, password });

    login(res.data.token);
    navigate("/");
  } catch (err) {
    alert(err.response?.data?.message || "Login failed");
  } finally {
    setLoading(false);
  }
};
  return (
    <div className="h-screen flex bg-zinc-100 dark:bg-[#0b141a] transition-colors">

      

      {/* RIGHT FORM */}
      <div className="flex-1 flex items-center justify-center">
        <div className="w-full max-w-md bg-white dark:bg-[#111b21] rounded-xl shadow-lg p-8">
          <h2 className="text-2xl font-semibold mb-6 text-center">
            Login
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="email"
              placeholder="Email address"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="
                w-full px-4 py-2 rounded
                bg-zinc-100 dark:bg-[#0b141a]
                border border-zinc-300 dark:border-zinc-700
                focus:outline-none focus:border-mongoGreen
              "
            />
            <input
              type="password"
              placeholder="Password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="
                w-full px-4 py-2 rounded
                bg-zinc-100 dark:bg-[#0b141a]
                border border-zinc-300 dark:border-zinc-700
                focus:outline-none focus:border-mongoGreen
              "
            />

            <button
              type="submit"
              className="
                w-full py-2 rounded
                bg-mongoGreen text-black font-semibold
                hover:opacity-90 transition
              "
            >
              Login
            </button>
          </form>

          <p className="text-sm text-center text-zinc-500 dark:text-zinc-400 mt-6">
            Don’t have an account?{" "}
            <Link to="/register" className="text-mongoGreen font-medium">
              Register
            </Link>
          </p>
        </div>
      </div>

    </div>
  );
}

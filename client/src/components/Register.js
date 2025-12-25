import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import axios from "axios";

export default function Register() {
  const [email, setEmail] = useState("");
  const { login } = useAuth(); // same login for now
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    login(email);
    axios.post("")
    navigate("/");
  };

  return (
    <div className="h-screen flex bg-zinc-100 dark:bg-[#0b141a] transition-colors">

      

      {/* RIGHT FORM */}
      <div className="flex-1 flex items-center justify-center">
        <div className="w-full max-w-md bg-white dark:bg-[#111b21] rounded-xl shadow-lg p-8">
          <h2 className="text-2xl font-semibold mb-6 text-center">
            Register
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

            <button
              type="submit"
              className="
                w-full py-2 rounded
                bg-mongoGreen text-black font-semibold
                hover:opacity-90 transition
              "
            >
              Register
            </button>
          </form>

          <p className="text-sm text-center text-zinc-500 dark:text-zinc-400 mt-6">
            Already have an account?{" "}
            <Link to="/login" className="text-mongoGreen font-medium">
              Login
            </Link>
          </p>
        </div>
      </div>

    </div>
  );
}

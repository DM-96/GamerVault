// src/pages/Login.jsx
import { useState, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/auth/login`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ email, password }),
        },
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Credenziali non valide.");
      }

      login(data.token, data.user);
      navigate("/library");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center p-4 relative">
      {/* 1. PULSANTE "TORNA ALLA HOME" IN ALTO A SINISTRA */}
      <Link
        to="/"
        className="absolute top-6 left-6 text-gray-400 hover:text-white text-sm font-medium flex items-center gap-2 transition"
      >
        ← Torna alla Home
      </Link>

      <div className="bg-gray-800 border border-gray-700 p-8 rounded-xl max-w-md w-full shadow-2xl">
        {/* 2. TITOLO CLICCABILE PER TORNARE ALLA HOME */}
        <div className="text-center mb-6">
          <Link
            to="/"
            className="text-3xl font-extrabold text-indigo-400 hover:text-indigo-300 transition tracking-wider inline-block"
          >
            🎮 GamerVault
          </Link>
          <p className="text-xs text-gray-400 mt-2">
            Inserisci le tue credenziali per accedere alla libreria
          </p>
        </div>

        {error && (
          <div className="bg-red-500/20 border border-red-500 text-red-300 p-3 rounded-lg text-sm text-center mb-4">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-gray-300 mb-1">
              Email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-gray-700 border border-gray-600 rounded-lg p-2.5 text-sm text-white focus:outline-none focus:border-indigo-500"
              placeholder="tuamail@esempio.com"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-300 mb-1">
              Password
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-gray-700 border border-gray-600 rounded-lg p-2.5 text-sm text-white focus:outline-none focus:border-indigo-500"
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-semibold py-2.5 rounded-lg transition disabled:opacity-50 mt-2 shadow-lg shadow-indigo-600/20"
          >
            {loading ? "Accesso in corso..." : "Accedi"}
          </button>
        </form>

        <p className="text-xs text-center text-gray-400 mt-6">
          Non hai ancora un account?{" "}
          <Link to="/register" className="text-indigo-400 hover:underline">
            Registrati qui
          </Link>
        </p>
      </div>
    </div>
  );
}

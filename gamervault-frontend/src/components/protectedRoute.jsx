// src/components/ProtectedRoute.jsx
import { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

export default function ProtectedRoute({ children }) {
  // Estraiamo lo stato dell'utente e del caricamento dal Context
  const { user, loading } = useContext(AuthContext);

  // 1. Se il Context sta ancora verificando se esiste un token in localStorage, mostriamo un caricamento
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center text-indigo-400">
        <p className="text-lg font-medium animate-pulse">
          Verifica sessione in corso...
        </p>
      </div>
    );
  }

  // 2. Se l'utente NON è autenticato, lo reindirizziamo alla pagina di Login
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // 3. Se l'utente è autenticato, mostriamo il componente figlio (es. la pagina Library)
  return children;
}

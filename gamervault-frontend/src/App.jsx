// src/App.jsx
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { useContext } from "react";
import { AuthProvider, AuthContext } from "./context/AuthContext";

// Importazione delle pagine
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Library from "./pages/Library";

// Componente Wrapper per proteggere le rotte riservate agli utenti loggati
function ProtectedRoute({ children }) {
  const { isAuthenticated } = useContext(AuthContext);

  if (!isAuthenticated) {
    // Se non è autenticato, reindirizza alla pagina di Login
    return <Navigate to="/login" replace />;
  }

  return children;
}

// Componente Wrapper per impedire l'accesso a Login/Register a chi è già autenticato
function PublicOnlyRoute({ children }) {
  const { isAuthenticated } = useContext(AuthContext);

  if (isAuthenticated) {
    // Se è già loggato, reindirizza alla Libreria
    return <Navigate to="/library" replace />;
  }

  return children;
}

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Rotta Pubblica: Home */}
          <Route path="/" element={<Home />} />

          {/* Rotte Pubbliche con restrizione se già autenticati */}
          <Route
            path="/login"
            element={
              <PublicOnlyRoute>
                <Login />
              </PublicOnlyRoute>
            }
          />
          <Route
            path="/register"
            element={
              <PublicOnlyRoute>
                <Register />
              </PublicOnlyRoute>
            }
          />

          {/* Rotta Protetta: accessibile solo con Token JWT valido */}
          <Route
            path="/library"
            element={
              <ProtectedRoute>
                <Library />
              </ProtectedRoute>
            }
          />

          {/* Fallback per rotte inesistenti: Reindirizza alla Home */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

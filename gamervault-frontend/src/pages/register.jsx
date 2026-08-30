// src/pages/Register.jsx
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function Register() {
  // Stati per memorizzare i valori inseriti nei campi dell'utente
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // Stato per gestire la visualizzazione dei messaggi di errore
  const [errorMessage, setErrorMessage] = useState("");
  // Stato per gestire la disabilitazione del pulsante durante la richiesta di rete
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Hook di react-router-dom per spostare l'utente dopo la registrazione
  const navigate = useNavigate();

  // Funzione eseguita all'invio del form
  const handleSubmit = async (e) => {
    e.preventDefault(); // Blocchiamo il ricaricamento automatico della pagina
    setErrorMessage(""); // Resettiamo eventuali messaggi di errore precedenti

    // 1. Validazione di base lato client: controllo corrispondenza password
    if (password !== confirmPassword) {
      setErrorMessage("Le password non coincidono.");
      return;
    }

    // 2. Controllo lunghezza minima password
    if (password.length < 6) {
      setErrorMessage("La password deve contenere almeno 6 caratteri.");
      return;
    }

    setIsSubmitting(true); // Attiviamo lo stato di caricamento

    try {
      // Chiamata API al nostro endpoint di registrazione in Node.js
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/auth/register`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ username, email, password }),
        },
      );

      const data = await response.json();

      if (!response.ok) {
        // Se il server risponde con un errore (es. email/username già usati), lo mostriamo
        throw new Error(data.message || "Errore durante la registrazione.");
      }

      // Se la registrazione va a buon fine, reindirizziamo al Login
      // Possiamo passare un flag nello stato per mostrare un messaggio di successo nel Login
      navigate("/login", {
        state: {
          successMessage: "Account creato con successo! Effettua il login.",
        },
      });
    } catch (error) {
      // Salviamo il messaggio di errore da mostrare nel box rosso dell'interfaccia
      setErrorMessage(error.message);
    } finally {
      setIsSubmitting(false); // Disattiviamo lo stato di caricamento
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900 text-white px-4">
      <div className="max-w-md w-full bg-gray-800 p-8 rounded-xl shadow-2xl border border-gray-700">
        {/* Titolo e descrizione */}
        <h2 className="text-3xl font-bold text-center mb-2 text-indigo-400">
          Crea un Account
        </h2>
        <p className="text-gray-400 text-sm text-center mb-6">
          Unisciti a GamerVault e inizia a tracciare i tuoi videogiochi.
        </p>

        {/* Box per i messaggi di errore */}
        {errorMessage && (
          <div className="bg-red-500/20 border border-red-500 text-red-300 p-3 rounded-lg mb-4 text-sm text-center">
            {errorMessage}
          </div>
        )}

        {/* Form di registrazione */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Campo Username */}
          <div>
            <label className="block text-sm font-medium mb-1">Username</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full bg-gray-700 border border-gray-600 rounded-lg p-2.5 text-white focus:outline-none focus:border-indigo-500"
              placeholder="Gamer123"
              required
            />
          </div>

          {/* Campo Email */}
          <div>
            <label className="block text-sm font-medium mb-1">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-gray-700 border border-gray-600 rounded-lg p-2.5 text-white focus:outline-none focus:border-indigo-500"
              placeholder="nome@email.com"
              required
            />
          </div>

          {/* Campo Password */}
          <div>
            <label className="block text-sm font-medium mb-1">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-gray-700 border border-gray-600 rounded-lg p-2.5 text-white focus:outline-none focus:border-indigo-500"
              placeholder="••••••••"
              required
            />
          </div>

          {/* Campo Conferma Password */}
          <div>
            <label className="block text-sm font-medium mb-1">
              Conferma Password
            </label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full bg-gray-700 border border-gray-600 rounded-lg p-2.5 text-white focus:outline-none focus:border-indigo-500"
              placeholder="••••••••"
              required
            />
          </div>

          {/* Pulsante di invio con stato di caricamento dinamico */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-indigo-600 hover:bg-indigo-700 font-semibold py-2.5 rounded-lg transition duration-200 shadow-md hover:shadow-indigo-500/20 disabled:opacity-50"
          >
            {isSubmitting ? "Registrazione in corso..." : "Registrati"}
          </button>
        </form>

        {/* Link per chi possiede già un account */}
        <p className="mt-4 text-center text-sm text-gray-400">
          Hai già un account?{" "}
          <Link to="/login" className="text-indigo-400 hover:underline">
            Accedi qui
          </Link>
        </p>
      </div>
    </div>
  );
}

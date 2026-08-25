// src/pages/Home.jsx
import { Link } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

export default function Home() {
  const { user } = useContext(AuthContext);

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col justify-between">
      {/* 1. BARRA DI NAVIGAZIONE (Navbar) */}
      <nav className="flex justify-between items-center px-8 py-5 border-b border-gray-800">
        <h1 className="text-2xl font-bold text-indigo-400 tracking-wider">
          🎮 GamerVault
        </h1>

        <div className="space-x-4">
          {user ? (
            <Link
              to="/library"
              className="bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2.5 rounded-lg font-medium transition"
            >
              Vai alla tua Libreria
            </Link>
          ) : (
            <>
              <Link
                to="/login"
                className="text-gray-300 hover:text-white px-4 py-2 text-sm font-medium transition"
              >
                Accedi
              </Link>
              <Link
                to="/register"
                className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-lg text-sm font-medium transition shadow-lg shadow-indigo-500/20"
              >
                Registrati gratis
              </Link>
            </>
          )}
        </div>
      </nav>

      {/* 2. SEZIONE PRINCIPALE (Hero Section) */}
      <main className="max-w-4xl mx-auto px-6 py-20 text-center flex-grow flex flex-col justify-center items-center">
        <span className="bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 px-4 py-1.5 rounded-full text-sm font-semibold mb-6">
          Il tuo backlog di videogiochi sotto controllo
        </span>

        <h2 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight">
          Organizza, traccia e completa la tua collezione di giochi.
        </h2>

        <p className="text-gray-400 text-lg md:text-xl max-w-2xl mb-10">
          Non dimenticare mai più quali giochi stai giocando, quali hai
          abbandonato e quante ore hai investito nelle tue avventure preferite.
        </p>

        {/* Pulsanti adattivi allo stato dell'utente */}
        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
          {user ? (
            <Link
              to="/library"
              className="bg-indigo-600 hover:bg-indigo-500 text-white px-8 py-4 rounded-xl text-lg font-semibold transition shadow-xl shadow-indigo-600/30 text-center"
            >
              Accedi alla tua Libreria
            </Link>
          ) : (
            <>
              <Link
                to="/register"
                className="bg-indigo-600 hover:bg-indigo-500 text-white px-8 py-4 rounded-xl text-lg font-semibold transition shadow-xl shadow-indigo-600/30 text-center"
              >
                Inizia Ora - È Gratis
              </Link>
              <Link
                to="/login"
                className="bg-gray-800 hover:bg-gray-700 border border-gray-700 text-gray-200 px-8 py-4 rounded-xl text-lg font-semibold transition text-center"
              >
                Hai già un account?
              </Link>
            </>
          )}
        </div>

        {/* 3. ANTEPRIMA DELLE CARATTERISTICHE */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-20 text-left w-full">
          <div className="bg-gray-800/50 p-6 rounded-xl border border-gray-800">
            <div className="text-2xl mb-2">📚</div>
            <h3 className="font-bold text-lg mb-1">Catalogo Personale</h3>
            <p className="text-gray-400 text-sm">
              Organizza tutti i tuoi titoli in un unico posto accessibile
              ovunque.
            </p>
          </div>
          <div className="bg-gray-800/50 p-6 rounded-xl border border-gray-800">
            <div className="text-2xl mb-2">⏳</div>
            <h3 className="font-bold text-lg mb-1">Traccia Ore e Stato</h3>
            <p className="text-gray-400 text-sm">
              Dividi i giochi in "In corso", "Completati" o "Da Giocare".
            </p>
          </div>
          <div className="bg-gray-800/50 p-6 rounded-xl border border-gray-800">
            <div className="text-2xl mb-2">⭐</div>
            <h3 className="font-bold text-lg mb-1">Vota e Recensisci</h3>
            <p className="text-gray-400 text-sm">
              Lascia il tuo punteggio personalizzato per ogni videogioco
              terminato.
            </p>
          </div>
        </div>
      </main>

      {/* FOOTER */}
      <footer className="py-6 text-center text-gray-500 text-sm border-t border-gray-800">
        GamerVault &copy; Progetto sviluppato con React & Node.js
      </footer>
    </div>
  );
}

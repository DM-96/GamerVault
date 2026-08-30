// src/pages/Library.jsx
import { useState, useEffect, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import AddGameModal from "../components/AddGameModal";

export default function Library() {
  const { user, token, logout } = useContext(AuthContext);

  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("TUTTI");
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Recupera i giochi dell'utente dal Back-End
  const fetchLibrary = async () => {
    setLoading(true);
    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/library`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      const data = await response.json();
      if (!response.ok)
        throw new Error(data.message || "Errore nel caricamento giochi.");

      setGames(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) fetchLibrary();
  }, [token]);

  // Aggiorna lo stato, voto o le ore di un gioco
  const handleUpdateGame = async (gameId, updatedData) => {
    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/library/${gameId}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(updatedData),
        },
      );

      if (response.ok) {
        fetchLibrary(); // Ricarica la lista aggiornata
      }
    } catch (err) {
      console.error("Errore durante l'aggiornamento:", err);
    }
  };

  // Rimuove un gioco dalla libreria
  const handleDeleteGame = async (gameId) => {
    if (
      !window.confirm(
        "Sei sicuro di voler rimuovere questo gioco dalla libreria?",
      )
    )
      return;

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/library/${gameId}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      if (response.ok) {
        setGames((prev) => prev.filter((g) => g.game_id !== gameId));
      }
    } catch (err) {
      console.error("Errore durante l'eliminazione:", err);
    }
  };

  // Filtra i giochi in base al tab selezionato
  const filteredGames =
    selectedStatus === "TUTTI"
      ? games
      : games.filter((g) => g.status === selectedStatus);

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      {/* Header */}
      <header className="flex justify-between items-center pb-6 mb-6 border-b border-gray-800">
        <div>
          <h1 className="text-2xl font-bold text-indigo-400">GamerVault</h1>
          <p className="text-sm text-gray-400">
            Benvenuto,{" "}
            <span className="text-white font-semibold">{user?.username}</span>!
          </p>
        </div>

        <div className="flex gap-3">
          <button
            onClick={() => setIsModalOpen(true)}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition shadow-md"
          >
            + Aggiungi Gioco
          </button>
          <button
            onClick={logout}
            className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition"
          >
            Logout
          </button>
        </div>
      </header>

      {/* Filtri Stato */}
      <div className="flex gap-2 overflow-x-auto pb-4 mb-6">
        {["TUTTI", "IN_CORSO", "COMPLETATO", "IN_PAUSA", "ABBANDONATO"].map(
          (status) => (
            <button
              key={status}
              onClick={() => setSelectedStatus(status)}
              className={`px-4 py-2 rounded-lg text-xs font-semibold uppercase transition ${
                selectedStatus === status
                  ? "bg-indigo-600 text-white"
                  : "bg-gray-800 text-gray-400 hover:bg-gray-700"
              }`}
            >
              {status.replace("_", " ")}
            </button>
          ),
        )}
      </div>

      {/* Stato Caricamento / Errore */}
      {loading && (
        <p className="text-center text-gray-400 py-10">
          Caricamento della tua collezione...
        </p>
      )}
      {error && <p className="text-center text-red-400 py-10">{error}</p>}

      {/* Griglia Giochi */}
      {!loading &&
        !error &&
        (filteredGames.length === 0 ? (
          <div className="text-center py-16 bg-gray-800/40 rounded-xl border border-gray-800">
            <p className="text-gray-400">
              Nessun gioco trovato in questa categoria.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredGames.map((game) => {
              const formattedDate = game.start_date
                ? new Date(game.start_date).toLocaleDateString("it-IT")
                : null;

              return (
                <div
                  key={game.game_id}
                  className="bg-gray-800 rounded-xl overflow-hidden border border-gray-700 shadow-lg flex flex-col justify-between hover:border-indigo-500/50 transition duration-200"
                >
                  {/* Copertina e Badge */}
                  <div className="h-48 overflow-hidden bg-gray-900 relative">
                    {game.cover_url ? (
                      <img
                        src={game.cover_url}
                        alt={game.title}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="flex items-center justify-center h-full text-gray-500 text-sm">
                        Nessuna Copertina
                      </div>
                    )}
                    <span className="absolute top-2 right-2 bg-indigo-600/90 text-white text-[11px] font-semibold px-2 py-0.5 rounded shadow">
                      {game.platform || "PC"}
                    </span>
                  </div>

                  {/* Dettagli Gioco */}
                  <div className="p-4 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-bold text-lg mb-0.5 truncate text-white">
                        {game.title}
                      </h3>
                      <p className="text-xs text-indigo-400 font-medium mb-3">
                        {game.genre || "Genere N/D"}
                      </p>

                      {/* Box Ore e Data Inizio */}
                      <div className="grid grid-cols-2 gap-2 mb-3 bg-gray-900/60 p-2 rounded-lg text-xs text-gray-300 border border-gray-700/40">
                        <div>
                          <span className="text-gray-500 block text-[10px]">
                            ORE GIOCATE
                          </span>
                          <span className="font-semibold text-white">
                            ⏱ {game.playtime_hours || 0}h
                          </span>
                        </div>
                        <div>
                          <span className="text-gray-500 block text-[10px]">
                            INIZIATO IL
                          </span>
                          <span className="font-semibold text-white">
                            {formattedDate || "N/D"}
                          </span>
                        </div>
                      </div>

                      {/* Note Personali se presenti */}
                      {game.notes && (
                        <div className="mb-3 bg-gray-900/40 p-2 rounded border border-gray-700/30">
                          <p className="text-xs text-gray-400 italic line-clamp-2">
                            "{game.notes}"
                          </p>
                        </div>
                      )}
                    </div>

                    {/* Controlli rapidi Stato e Voto */}
                    <div className="space-y-3 pt-3 border-t border-gray-700/50">
                      <div>
                        <label className="block text-[11px] text-gray-400 mb-1">
                          Stato
                        </label>
                        <select
                          value={game.status || "IN_CORSO"}
                          onChange={(e) =>
                            handleUpdateGame(game.game_id, {
                              ...game,
                              status: e.target.value,
                            })
                          }
                          className="w-full bg-gray-700 border border-gray-600 rounded p-1.5 text-xs text-white focus:outline-none"
                        >
                          <option value="IN_CORSO">In corso</option>
                          <option value="COMPLETATO">Completato</option>
                          <option value="IN_PAUSA">In pausa</option>
                          <option value="ABBANDONATO">Abbandonato</option>
                        </select>
                      </div>

                      <div className="flex justify-between items-center">
                        <div>
                          <label className="block text-[11px] text-gray-400 mb-1">
                            Voto (1-10)
                          </label>
                          <input
                            type="number"
                            min="1"
                            max="10"
                            value={game.rating || ""}
                            onChange={(e) =>
                              handleUpdateGame(game.game_id, {
                                ...game,
                                rating: Number(e.target.value),
                              })
                            }
                            className="w-16 bg-gray-700 border border-gray-600 rounded p-1 text-xs text-center text-white"
                            placeholder="-"
                          />
                        </div>

                        <button
                          onClick={() => handleDeleteGame(game.game_id)}
                          className="text-xs text-red-400 hover:text-red-300 transition mt-3"
                        >
                          Rimuovi
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ))}

      {/* Modal Aggiungi Gioco */}
      {isModalOpen && (
        <AddGameModal
          onClose={() => setIsModalOpen(false)}
          onGameAdded={fetchLibrary}
        />
      )}
    </div>
  );
}

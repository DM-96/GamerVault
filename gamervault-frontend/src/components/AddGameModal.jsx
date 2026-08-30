// src/components/AddGameModal.jsx
import { useState, useContext, useEffect } from "react";
import { AuthContext } from "../context/AuthContext";

export default function AddGameModal({ onClose, onGameAdded }) {
  const { token } = useContext(AuthContext);

  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [selectedGame, setSelectedGame] = useState(null);

  // Stati per i dettagli del gioco
  const [status, setStatus] = useState("IN_CORSO");
  const [rating, setRating] = useState(8);
  const [platform, setPlatform] = useState("PC");
  const [playtimeHours, setPlaytimeHours] = useState(0);
  const [notes, setNotes] = useState("");
  const [startDate, setStartDate] = useState("");

  const [isSearching, setIsSearching] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [imgErrors, setImgErrors] = useState({});

  // Funzione di supporto per recuperare i giochi dal DB locale MySQL
  const fetchLocalGames = async () => {
    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/api/games`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) return [];
      const data = await res.json();
      return data;
    } catch (e) {
      return [];
    }
  };

  useEffect(() => {
    const delayDebounceFn = setTimeout(async () => {
      setIsSearching(true);
      setError("");

      const apiKey = import.meta.env.VITE_RAWG_API_KEY;

      // Se non c'è testo di ricerca oppure manca la chiave API di RAWG, usa i giochi del tuo Database SQL
      if (
        !searchQuery.trim() ||
        !apiKey ||
        apiKey === "inserisci_qui_la_tua_api_key_rawg"
      ) {
        const dbGames = await fetchLocalGames();
        if (searchQuery.trim()) {
          const filtered = dbGames.filter((g) =>
            (g.title || g.name || "")
              .toLowerCase()
              .includes(searchQuery.toLowerCase()),
          );
          setSearchResults(filtered);
        } else {
          setSearchResults(dbGames);
        }
        setIsSearching(false);
        return;
      }

      // Ricerca via API RAWG esterna
      try {
        const response = await fetch(
          `https://api.rawg.io/api/games?key=${apiKey}&search=${encodeURIComponent(
            searchQuery,
          )}&page_size=6`,
        );
        const data = await response.json();
        if (!response.ok) throw new Error("Errore API");
        setSearchResults(data.results || []);
      } catch (err) {
        // Fallback sul DB MySQL se l'API RAWG fallisce
        const dbGames = await fetchLocalGames();
        setSearchResults(dbGames);
      } finally {
        setIsSearching(false);
      }
    }, 300);

    return () => clearTimeout(delayDebounceFn);
  }, [searchQuery, token]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedGame) {
      setError("Seleziona prima un gioco dalla lista.");
      return;
    }

    setIsSubmitting(true);
    setError("");

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/library`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            game_id: selectedGame.id || selectedGame.game_id,
            title: selectedGame.name || selectedGame.title,
            cover_url: selectedGame.background_image || selectedGame.cover_url,
            genre:
              selectedGame.genres?.[0]?.name || selectedGame.genre || "N/A",
            status,
            rating: Number(rating),
            platform,
            playtime_hours: Number(playtimeHours),
            notes,
            start_date: startDate || null,
          }),
        },
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Impossibile aggiungere il gioco.");
      }

      onGameAdded();
      onClose();
    } catch (err) {
      setError(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-gray-800 border border-gray-700 rounded-xl max-w-lg w-full p-6 shadow-2xl relative max-h-[90vh] flex flex-col">
        <div className="flex justify-between items-center pb-4 mb-4 border-b border-gray-700">
          <h2 className="text-xl font-bold text-indigo-400">
            Aggiungi un Gioco
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white font-bold"
          >
            ✕
          </button>
        </div>

        {error && (
          <div className="bg-red-500/20 border border-red-500 text-red-300 p-2 rounded-lg mb-4 text-xs text-center">
            {error}
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          className="flex-1 flex flex-col overflow-hidden gap-4"
        >
          <div>
            <label className="block text-xs font-semibold text-gray-300 mb-1">
              Cerca Titolo
            </label>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setSelectedGame(null);
              }}
              placeholder="Cerca un gioco..."
              className="w-full bg-gray-700 border border-gray-600 rounded-lg p-2.5 text-sm text-white focus:outline-none focus:border-indigo-500"
            />
          </div>

          <div className="flex-1 overflow-y-auto max-h-40 bg-gray-900 border border-gray-700 rounded-lg p-2">
            {isSearching && (
              <p className="text-xs text-gray-400 text-center py-4">
                Ricerca in corso...
              </p>
            )}
            {!isSearching &&
              searchResults.map((game) => {
                const gameId = game.id || game.game_id;
                const gameTitle = game.name || game.title;
                const gameCover = game.background_image || game.cover_url;
                const isSelected =
                  selectedGame &&
                  (selectedGame.id || selectedGame.game_id) === gameId;

                return (
                  <div
                    key={gameId}
                    onClick={() => setSelectedGame(game)}
                    className={`flex items-center gap-3 p-2 rounded-lg cursor-pointer transition mb-1 ${
                      isSelected
                        ? "bg-indigo-600/30 border border-indigo-500"
                        : "hover:bg-gray-800"
                    }`}
                  >
                    {gameCover && !imgErrors[gameId] ? (
                      <img
                        src={gameCover}
                        alt={gameTitle}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setImgErrors((prev) => ({ ...prev, [gameId]: true }))
                        }
                        className="w-10 h-10 object-cover rounded bg-gray-700 flex-shrink-0"
                      />
                    ) : (
                      <div className="w-10 h-10 bg-indigo-900/50 rounded flex items-center justify-center text-indigo-300 flex-shrink-0">
                        🎮
                      </div>
                    )}
                    <p className="text-sm font-semibold truncate text-white">
                      {gameTitle}
                    </p>
                  </div>
                );
              })}
          </div>

          {/* Form Dettagli extra se un gioco è selezionato */}
          {selectedGame && (
            <div className="space-y-3 pt-3 border-t border-gray-700 overflow-y-auto max-h-52">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold text-gray-300 mb-1">
                    Stato
                  </label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    className="w-full bg-gray-700 border border-gray-600 rounded-lg p-2 text-xs text-white"
                  >
                    <option value="IN_CORSO">In corso</option>
                    <option value="COMPLETATO">Completato</option>
                    <option value="IN_PAUSA">In pausa</option>
                    <option value="ABBANDONATO">Abbandonato</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-gray-300 mb-1">
                    Piattaforma
                  </label>
                  <select
                    value={platform}
                    onChange={(e) => setPlatform(e.target.value)}
                    className="w-full bg-gray-700 border border-gray-600 rounded-lg p-2 text-xs text-white"
                  >
                    <option value="PC">PC</option>
                    <option value="PlayStation">PlayStation</option>
                    <option value="Xbox">Xbox</option>
                    <option value="Nintendo Switch">Nintendo Switch</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-gray-300 mb-1">
                    Voto (1-10)
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="10"
                    value={rating}
                    onChange={(e) => setRating(e.target.value)}
                    className="w-full bg-gray-700 border border-gray-600 rounded-lg p-2 text-xs text-white"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-gray-300 mb-1">
                    Ore Giocate
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={playtimeHours}
                    onChange={(e) => setPlaytimeHours(e.target.value)}
                    className="w-full bg-gray-700 border border-gray-600 rounded-lg p-2 text-xs text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-gray-300 mb-1">
                  Data Inizio
                </label>
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="w-full bg-gray-700 border border-gray-600 rounded-lg p-2 text-xs text-white"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-gray-300 mb-1">
                  Note o Pensieri
                </label>
                <textarea
                  rows="2"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="E.g. Gioco bellissimo, boss finale difficile..."
                  className="w-full bg-gray-700 border border-gray-600 rounded-lg p-2 text-xs text-white resize-none"
                />
              </div>
            </div>
          )}

          <div className="flex justify-end gap-3 pt-3 border-t border-gray-700 mt-auto">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg text-xs font-semibold"
            >
              Annulla
            </button>
            <button
              type="submit"
              disabled={!selectedGame || isSubmitting}
              className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-semibold disabled:opacity-50"
            >
              {isSubmitting ? "Salvataggio..." : "Aggiungi alla Libreria"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

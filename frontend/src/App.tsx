import { useEffect, useState } from "react";
import GameForm from "./components/GameForm";
import GameList from "./components/GameList";
import {
  createGame,
  deleteGame,
  getGames,
  updateGame
} from "./services/gameService";
import type { Game, GameFormData } from "./types/Game";

function App() {
  const [games, setGames] = useState<Game[]>([]);
  const [selectedGame, setSelectedGame] = useState<Game | null>(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function loadGames() {
    try {
      const data = await getGames();
      setGames(data);
      setError("");
    } catch {
      setError("Mängude laadimine ebaõnnestus. Kontrolli, kas backend töötab.");
    }
  }

  useEffect(() => {
    loadGames();
  }, []);

  async function handleSubmit(gameData: GameFormData | Game) {
    try {
      if ("id" in gameData) {
        await updateGame(gameData);
        setMessage("Mängu muudeti edukalt.");
      } else {
        await createGame(gameData);
        setMessage("Mäng lisati edukalt.");
      }

      setSelectedGame(null);
      setError("");
      await loadGames();
    } catch {
      setError("Salvestamine ebaõnnestus. Kontrolli sisestatud andmeid.");
      setMessage("");
    }
  }

  async function handleDelete(id: number) {
    const confirmed = confirm("Kas oled kindel, et tahad selle mängu kustutada?");

    if (!confirmed) {
      return;
    }

    try {
      await deleteGame(id);
      setMessage("Mäng kustutati edukalt.");
      setError("");
      await loadGames();
    } catch {
      setError("Kustutamine ebaõnnestus.");
      setMessage("");
    }
  }

  return (
    <main className="app">
      <header>
        <h1>Mängukollektsioon</h1>
        <p>Full-stack CRUD rakendus mängude haldamiseks</p>
      </header>

      {message && <p className="message success">{message}</p>}
      {error && <p className="message error">{error}</p>}

      <GameForm
        selectedGame={selectedGame}
        onSubmit={handleSubmit}
        onCancelEdit={() => setSelectedGame(null)}
      />

      <section className="list-section">
        <h2>Mängude nimekiri</h2>

        <GameList
          games={games}
          onEdit={setSelectedGame}
          onDelete={handleDelete}
        />
      </section>
    </main>
  );
}

export default App;

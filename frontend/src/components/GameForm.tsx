import { useEffect, useState } from "react";
import type { Game, GameFormData } from "../types/Game";

type Props = {
  selectedGame: Game | null;
  onSubmit: (game: GameFormData | Game) => void;
  onCancelEdit: () => void;
};

const emptyForm: GameFormData = {
  title: "",
  genre: "",
  platform: "",
  releaseYear: new Date().getFullYear(),
  rating: 0,
  price: 0
};

function GameForm({ selectedGame, onSubmit, onCancelEdit }: Props) {
  const [formData, setFormData] = useState<GameFormData | Game>(emptyForm);
  const [error, setError] = useState("");

  useEffect(() => {
    if (selectedGame) {
      setFormData(selectedGame);
    } else {
      setFormData(emptyForm);
    }
    setError("");
  }, [selectedGame]);

  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = event.target;

    setFormData({
      ...formData,
      [name]: name === "title" || name === "genre" || name === "platform"
        ? value
        : Number(value)
    });
  }

  function validateForm() {
    if (!formData.title.trim()) return "Pealkiri on kohustuslik.";
    if (!formData.genre.trim()) return "Žanr on kohustuslik.";
    if (!formData.platform.trim()) return "Platvorm on kohustuslik.";
    if (formData.releaseYear < 1970 || formData.releaseYear > 2100) {
      return "Väljalaskeaasta peab olema 1970 ja 2100 vahel.";
    }
    if (formData.rating < 0 || formData.rating > 10) {
      return "Hinnang peab olema 0 ja 10 vahel.";
    }
    if (formData.price < 0 || formData.price > 1000) {
      return "Hind peab olema 0 ja 1000 vahel.";
    }

    return "";
  }

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();

    const validationError = validateForm();

    if (validationError) {
      setError(validationError);
      return;
    }

    onSubmit(formData);
    setFormData(emptyForm);
    setError("");
  }

  return (
    <form className="game-form" onSubmit={handleSubmit}>
      <h2>{selectedGame ? "Muuda mängu" : "Lisa uus mäng"}</h2>

      {error && <p className="message error">{error}</p>}

      <div className="form-grid">
        <label>
          Pealkiri
          <input
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Näiteks Minecraft"
          />
        </label>

        <label>
          Žanr
          <input
            name="genre"
            value={formData.genre}
            onChange={handleChange}
            placeholder="Näiteks RPG"
          />
        </label>

        <label>
          Platvorm
          <input
            name="platform"
            value={formData.platform}
            onChange={handleChange}
            placeholder="Näiteks PC"
          />
        </label>

        <label>
          Väljalaskeaasta
          <input
            name="releaseYear"
            type="number"
            value={formData.releaseYear}
            onChange={handleChange}
          />
        </label>

        <label>
          Hinnang
          <input
            name="rating"
            type="number"
            step="0.1"
            value={formData.rating}
            onChange={handleChange}
          />
        </label>

        <label>
          Hind
          <input
            name="price"
            type="number"
            step="0.01"
            value={formData.price}
            onChange={handleChange}
          />
        </label>
      </div>

      <div className="form-buttons">
        <button type="submit">
          {selectedGame ? "Salvesta muudatused" : "Lisa mäng"}
        </button>

        {selectedGame && (
          <button type="button" className="secondary" onClick={onCancelEdit}>
            Tühista
          </button>
        )}
      </div>
    </form>
  );
}

export default GameForm;

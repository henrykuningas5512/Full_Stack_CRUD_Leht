import axios from "axios";
import type { Game, GameFormData } from "../types/Game";

const API_URL = "http://localhost:5000/api/games";

export async function getGames(): Promise<Game[]> {
  const response = await axios.get<Game[]>(API_URL);
  return response.data;
}

export async function createGame(game: GameFormData): Promise<Game> {
  const response = await axios.post<Game>(API_URL, game);
  return response.data;
}

export async function updateGame(game: Game): Promise<void> {
  await axios.put(`${API_URL}/${game.id}`, game);
}

export async function deleteGame(id: number): Promise<void> {
  await axios.delete(`${API_URL}/${id}`);
}

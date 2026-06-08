export type Game = {
  id: number;
  title: string;
  genre: string;
  platform: string;
  releaseYear: number;
  rating: number;
  price: number;
};

export type GameFormData = Omit<Game, "id">;

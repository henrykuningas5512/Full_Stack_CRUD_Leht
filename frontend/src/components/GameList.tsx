import type { Game } from "../types/Game";

type Props = {
  games: Game[];
  onEdit: (game: Game) => void;
  onDelete: (id: number) => void;
};

function GameList({ games, onEdit, onDelete }: Props) {
  if (games.length === 0) {
    return <p className="empty-text">Mänge pole veel lisatud.</p>;
  }

  return (
    <div className="table-wrapper">
      <table>
        <thead>
          <tr>
            <th>Pealkiri</th>
            <th>Žanr</th>
            <th>Platvorm</th>
            <th>Aasta</th>
            <th>Hinnang</th>
            <th>Hind</th>
            <th>Tegevused</th>
          </tr>
        </thead>

        <tbody>
          {games.map((game) => (
            <tr key={game.id}>
              <td>{game.title}</td>
              <td>{game.genre}</td>
              <td>{game.platform}</td>
              <td>{game.releaseYear}</td>
              <td>{game.rating}/10</td>
              <td>{game.price} €</td>
              <td className="actions">
                <button onClick={() => onEdit(game)}>Muuda</button>
                <button className="danger" onClick={() => onDelete(game.id)}>
                  Kustuta
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default GameList;

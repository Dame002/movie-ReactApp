import type { Movie } from "../Data/films";

type FilmProps = {
    movie: Movie;
};

export default function Film({ movie }: FilmProps) {
    return (
      <tr>
        <td>{movie.id}</td>
        <td>{movie.title}</td>
        <td>{movie.genre}</td>
        <td>{movie.note}</td>
      </tr>
    );
}
import type { Movie } from "../Data/films";
import Film from "./Film";

type FilmListProps = {
    movies: Movie[];
};

export default function FilmList({ movies }: FilmListProps) {
    return (
      <table border={1} cellPadding={5} cellSpacing={0}>
        <thead>
            <tr> 
                <th>ID</th>
                <th>Title</th>
                <th>Genre</th>
                <th>Note</th>
            </tr>
        </thead>

        <tbody>
            {movies.map((movie) => (
                <Film key={movie.id} movie={movie} />
            ))}
        </tbody>

      </table>
    );
}
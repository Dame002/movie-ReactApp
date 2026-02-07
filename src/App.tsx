import { useState } from "react";
import { films } from "./Data/films";
import type { Movie } from "./Data/films";
import FilmList from "./components/FilmList";


export default function App() {
  const [titleInput, setTitleInput] = useState("");
  const [genreInput, setGenreInput] = useState("");
  const [noteInput, setNoteInput] = useState(0);

  const [filteredMovies, setFilteredMovies] = useState<Movie[]>(films);

  const handleSearch = () => {
    const result = films.filter(
      (movie) =>
        (titleInput === "" ||
          movie.title.toLowerCase().includes(titleInput.toLowerCase())) &&
        (genreInput === "" ||
          movie.genre.toLowerCase().includes(genreInput.toLowerCase())) &&
        movie.note >= noteInput
    );

    setFilteredMovies(result);
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Rechercher film</h2>

    
      <div style={{ marginBottom: 15 }}>
        <input
          placeholder="Title"
          value={titleInput}
          onChange={e => setTitleInput(e.target.value)}
        />
       

        <input
          placeholder="Genre"
          value={genreInput}
          onChange={e => setGenreInput(e.target.value)}
        />

        <input
          type="number"
          min={0}
          max={5}
          step={0.1}
          value={noteInput}
          onChange={e => setNoteInput(Number(e.target.value))}
          style={{ marginLeft: 10 }}
        />

        <button
          onClick={handleSearch}
          style={{ marginLeft: 10 }}
        >
          Rechercher
        </button>
      </div>

   
      <FilmList movies={filteredMovies} />
    </div>
  );
}

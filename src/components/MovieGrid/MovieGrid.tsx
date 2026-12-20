import styles from "./MovieGrid.module.css";
import type { Movie } from "@/types/movie";

type MovieGridProps = {
  movies: Movie[];
  onSelect: (movie: Movie) => void;
};

export function MovieGrid({ movies, onSelect }: MovieGridProps) {
  return movies.length > 0 ? (
    <ul className={styles.grid}>
      {movies.map((movie) => (
        <li key={movie.id}>
          <button
            onClick={() => onSelect(movie)}
            type="button"
            className={styles.card}
          >
            {movie.poster_path ? (
              <img
                className={styles.image}
                src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                alt={movie.title}
                loading="lazy"
              />
            ) : (
              <div className={styles.placeholder}>No poster</div>
            )}

            <h2 className={styles.title}>{movie.title}</h2>
          </button>
        </li>
      ))}
    </ul>
  ) : null;
}

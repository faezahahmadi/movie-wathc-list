import MovieItem from "./MovieItem";
export default function MovieList({ movies, toggledWatched, deleteMovie }) {
    if (movies.length === 0) return <p>No movies found. Add one!</p>;
    return (
        <ul className="list">
            {movies.map((movie) => (
                <MovieItem
                    key={movie.id}
                    movie={movie}
                    toggleWatched={toggledWatched}
                    deleteMovie={deleteMovie}
                />
            ))}
        </ul>
    );
}

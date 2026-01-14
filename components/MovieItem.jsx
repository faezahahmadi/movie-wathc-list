export default function MovieItem({ movie, toggleWatched, deleteMovie }) {
    return (
        <li className="item">
            <div>
                <div className="itemTitle">
                    {movie.title}
                    {movie.genre}
                </div>
                <div className="itemTitle">
                    {movie.watched ? "watched" : "Unwatched"}
                </div>
                <button className="btn" onClick={() => { toggleWatched(movie.id) }}>Toggle Watched</button>
                <button className="btn" onClick={() => { deleteMovie(movie.id) }}>Delete</button>
            </div>
        </li>

    );
}
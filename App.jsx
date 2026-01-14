import './App.css';
import Card from './components/Card'
import { useState } from 'react';
import AddMovieForm from './components/AddMovieForm';
import MovieList from "./components/MovieList"
import Summary from "./components/Summary"
import MovieItem from './components/MovieItem';

function createId() {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return crypto.randomUUID()
  }
  return `${Date.now()}-${Math.random()}`
}

function App() {
  const [movies, setMovies] = useState([])
  const [filter, setFilter] = useState("All")
  const visibleMovies = movies.filter((m) => {
    if (filter === "Watched") return m.watched;
    if (filter === "Unwatched") return !m.watched
    return true;
  })

  const totalMovies = movies.length
  const watchedCount = movies.filter(m => m.watched).length
  const unwatchedCount = totalMovies - watchedCount
  const allWatched = totalMovies > 0 && watchedCount === totalMovies

  function handleAddMovie(data) {
    setMovies((prev) => [
      { id: createId(), ...data },
      ...prev,
    ])
  }

  function handleToggleMovie(id) {
    setMovies((prev) =>
      prev.map((m) =>
        m.id === id ? { ...m, watched: !m.watched } : m
      )
    )
  }

  function handleDeleteMovie(id) {
    setMovies((prev) => prev.filter((m) => m.id !== id));
  }


  return (
    <div className='page'>
      <header className='header'>
        <div>
          <h2 className="title">Watchlist Movie App</h2>
          <p className='subTitle'>Assignment two project</p>
        </div>
      </header>
      <Summary
        total={totalMovies}
        watched={watchedCount}
        unwatched={unwatchedCount}
        allWatched={allWatched}
      />
      <Card title={"Add movie"}>
        <AddMovieForm onAddMovies={handleAddMovie}></AddMovieForm>
      </Card>


      <Card className="card"
        title="Watchlist"
        right={
          <select
            className="select"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="All">All</option>
            <option value="Watched">Watched</option>
            <option value="Unwatched">Unwatched</option>
          </select>
        }
      >
        <MovieList
          movies={visibleMovies}
          deleteMovie={handleDeleteMovie}
          toggledWatched={handleToggleMovie}
        />
      </Card>
    </div>


  );
}
export default App;
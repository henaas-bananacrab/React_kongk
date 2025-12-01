import { fetchMovies } from './api';
//import { CreateStudent } from './api2';
import { useEffect, useState } from "react";
import './App.css'

function App() {
  const [movies, setMovies] = useState([]);

  async function loadMovies() {
    try {
      const resp = await fetchMovies();
      // API returns { success: true, data: [...] }
      const moviesData = resp && resp.data ? resp.data : [];
      setMovies(moviesData);
      console.log('Loaded movies:', moviesData);
    } catch (error) {
      console.error("(Error 404) could not fetch movies:", error);
    }
  }

  useEffect(() => {
    loadMovies();
  }, []);

  return (
    <>
      <div className="App">
        <h1>Movie List</h1>
        <ul>
          {movies.map(movie => (
            <li key={movie.id}>
              {movie.title} - Directed by {movie.director} ({movie.releaseYear})
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}

export default App

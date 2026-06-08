import { useDebounce } from 'react-use';
import { useState, useEffect, useCallback } from 'react'
import Search from './components/Search.jsx'
import Spinner from './components/Spinner.jsx';
import MovieCard from './components/MovieCard.jsx';
import { updateSearchCount } from './appwrite.js';

const API_BASE_URL = 'https://api.tvmaze.com';

const App = () => {

  const [searchTerm, setSearchTerm] = useState('')
  const [errorMessage, setErrorMessage] = useState('')
  const [movieList, setMovieList] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState('')

  useDebounce(()=> setDebouncedSearchTerm(searchTerm), 1000, [searchTerm])

  const fetchMovies = useCallback(async (query = '') => {
    const searchQuery = query.trim()

    await Promise.resolve()
    setIsLoading(true)
    setErrorMessage('')

    try {
      const endpoint = `${API_BASE_URL}/search/shows?q=${encodeURIComponent(searchQuery || 'avatar')}`;

      const response = await fetch(endpoint);

      if (!response.ok) {
        throw new Error(`Failed to fetch movies`);
      }

      const data = await response.json()
      console.log(data);

      if (!Array.isArray(data)) {
        setErrorMessage('Failed to fetch movies');
        setMovieList([])
        return;
      }

      const movies = data.filter((movie) => movie.show)
      setMovieList(movies)

      if(searchQuery && movies.length > 0){
        await updateSearchCount(searchQuery, movies[0].show)
      }

    } catch (error) {
      console.error('Error fetching movies:', error);
      setErrorMessage(error.message)
    }

    finally{
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      fetchMovies(debouncedSearchTerm)
    }, 0)

    return () => clearTimeout(timeoutId)
  }, [debouncedSearchTerm, fetchMovies])


  return (
    <main>
      <div className='pattern'>

        <div className='wrapper'>

          <header>
            <img src="./hero.png" alt="Hero banner" />
            <h1>Find <span className='text-gradient'>Movies</span> You'll Enjoy Without the Hassle</h1>
          </header>

          <Search searchTerm={searchTerm} setSearchTerm={setSearchTerm}/>

          <section className='all-movies'>
            <h2 className='mt-10'>Popular Movies</h2>

            {isLoading ? (<div className='text-white'><Spinner /></div>) : errorMessage ? (<p className='text-red-500'>{errorMessage}</p>) : (
              <ul>
                {movieList.map((movie) => (
                  <MovieCard key={movie.show.id} movie={movie}/>
                ))}
              </ul>
            )}
          </section>

        </div>

      </div>
    </main>
)}

export default App

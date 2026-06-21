import { useEffect, useState } from 'react'
import { movieApi } from '@/services/movieService'

interface Movie {
  id: number
  title: string
  poster_path: string
  vote_average: number
}

const App = () => {
  const [movies, setMovies] = useState<Movie[]>([])

  useEffect(() => {
    movieApi.get('/movie/popular').then((res) => {
      setMovies(res.data.results)
    })
  }, [])

  return (
    <div className="bg-zinc-950 min-h-screen p-8">
      <h1 className="text-white text-4xl font-bold mb-8">CineSpoilerS 🎟️</h1>
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {movies.map((movie) => (
          <div key={movie.id} className="rounded-lg overflow-hidden bg-zinc-900">
            <img
              src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
              alt={movie.title}
              className="w-full object-cover"
            />
            <div className="p-2">
              <p className="text-white text-sm font-medium truncate">{movie.title}</p>
              <p className="text-yellow-400 text-xs">⭐ {movie.vote_average.toFixed(1)}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default App
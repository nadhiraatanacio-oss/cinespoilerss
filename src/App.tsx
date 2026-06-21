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
      console.log(res.data.results)
    })
  }, [])

  return (
    <div className="bg-black min-h-screen flex items-center justify-center">
      <h1 className="text-white text-4xl font-bold">CineSpoilerS 🎟️</h1>
    </div>
  )
}

export default App
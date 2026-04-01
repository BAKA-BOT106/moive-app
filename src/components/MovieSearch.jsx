import React, { useEffect, useState } from 'react'
import './MovieSearch.css'
import MovieCard from './MovieCard'
import Search_icon from '../assets/search.svg'

const MovieSearch = () => {

    const [movies, setMovies] = useState([])
    const [searchTerm, setSearchTerm] = useState('')


    const searchMovies = async (title) => {

        try {
            const url = `http://www.omdbapi.com/?apikey=${import.meta.env.VITE_APP_ID}&s=${encodeURIComponent(title)}`
            const response = await fetch(url)
            const data = await response.json()
            console.log(data)
            setMovies(data.Search)
        } catch (error) {
            console.log(error)

        }
    }
    useEffect(()=> {
        searchMovies('batman')
    },[])


    return (
        <div className='container'>
            <h1 className='app-title'>Movie app </h1>
            <div className='search-bar' >
                <input type="text" placeholder='Search...' value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
                <img src={Search_icon} alt="" onClick={() => searchMovies(searchTerm)} />
            </div>
            {movies?.length > 0 ? <>
                {movies.map((movie) =>
                    <MovieCard key={movie.imdbID} movie={movie} />)}
            </>
                :
                <>
                    <p>movie not found</p>
                </>}


        </div>
    )
}

export default MovieSearch

import React from 'react'
import './MovieCard.css'
import Movie_1 from '../assets/movie1.webp'

const MovieCard = ({movie}) => {
    return (
        <div className='main-container'>
            <div className='movie'>
                <img src={movie.Poster} alt="" />
                <h1>{movie.Title}</h1>
                <p>Director {movie.Plot}</p>
            </div>
        </div>
    )
}

export default MovieCard

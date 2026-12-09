import movies from "./pixar.json";

const Movie = () => {
  return(
  <div>
      <h1>Mina filmer</h1>
      <br />

<div className="grid grid-cols-2">
      {movies["feature-films"].map((movie) => (
        <div key={movie.title}>
          <h2>{movie.title}</h2>
          <img className="moviePoster" src={`${movie.poster}.webp`} alt={movie.title} />
          

          <p>Släppt: {movie.releaseDate}</p>          
        </div>
      ))}
    </div>
    </div>
    )
}

export default Movie;
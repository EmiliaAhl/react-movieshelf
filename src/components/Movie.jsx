//Skapar komponenten. Med {movies} tar vi emot en prop som innehåller information från json filen
const Movie = ({ movies }) => {
  return(
    <div>
      <h1>Mina filmer</h1>
      <br />
      <div className="grid grid-cols-2">
        {/* Måste sätta arrayens namn inom [] för att den innehåller ett bindessträck*/}
        {movies["feature-films"].map((movie) => (
          //Key hjälper oss identifiera vilken film det är
          <div key={movie.title}>
            <h2>{movie.title}</h2>
            <div className="grid grid-cols-2">
              <img className="moviePoster" src={`${movie.poster}.webp`} alt={movie.title} />
              <div>
                <p>Regissör: {movie.director} </p>
                {/*Date omvandlar datumet till något mer läsbart, detta defineras i slutet*/}
                <p>Släppt: {new Date(movie.releaseDate).toLocaleDateString("sv-SE", {day: "numeric", month: "long", year: "numeric"})}</p>
                <p>Speltid: {movie.durationMin} minuter</p>
                <p>IMDb: {movie.IMDbScore} stjärnor </p>
                {/* If statement. Om watched är sant visas "Sett", om det är falskt visas "Inte sett" */}
                {movie.watched ? "Sett" : "Inte sett"}
              </div>
            </div>
            <div>
              {/*Går igenom huvudkaraktärerna och deras skådespelare*/}
              {movie.mainCharacters.map((character) => (
                <div key={character.characterName}>
                  <p>{character.actorName} i rollen som {character.characterName} </p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Movie;
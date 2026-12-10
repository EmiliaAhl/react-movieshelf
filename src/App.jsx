//Importerar funktioner och våra skapade komponenter
import { useState, useEffect } from "react";
import Banner from "./components/Banner";
import Movie from "./components/Movie";
import "./App.css";

function App() {

  //Skapar ett state och sparar denna i variabeln movies som uppdateras med funktionen setMovies
  const [movies, setMovies] = useState(null);

  //Bestämmer när filen ska hämtas. Eftersom att [] är tom i slutet så hämtas den med en gång när komponenten visas
 useEffect(() => {
  //Hämtar filen
  fetch("pixar.json")
    //Skapar en promise. Tar responsen från fetch och omvandlar till javascript data
    .then((response) => {return response.json();})
    //Sparar informationen från föregående i en state
    .then((data) => {setMovies(data);})
  }, []);

  return (
    <>
     <Banner>Min filmhylla</Banner>
     {/*om movies innehåller information så visas galleriet, annars laddas inte datan*/}
     {movies && <Movie movies={movies} />}
    </>
  )
}

export default App;

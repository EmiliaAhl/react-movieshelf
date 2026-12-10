//Hämtar bilden och sparar i variabel så vi inte behöver skriva hela filsökvägen i komponenten
import logo from "../assets/logo.png"

/*
  Genom att lägga in {children} så blir texten i header komponenten det vi skriver mellan taggarna 
  i html filen. Den ser då ut som en vanlig html tagg.
*/
const Banner = ({children}) => {
  return (
    <header className="row mb-4">
      <div className="col-4">
        <img src={logo} className="logo" alt="logo" />
      </div>
      <div className="col-4 mt-10 h1">
        {children}
        </div>
    </header>
  )
}

export default Banner;
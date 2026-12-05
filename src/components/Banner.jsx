import logo from "../assets/logo.png"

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
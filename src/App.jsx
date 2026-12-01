function App() {
  return (
    <>

      <nav className="navbar bg-body-tertiary fixed-top">
        <div className="container-fluid">
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="offcanvas"
            data-bs-target="#offcanvasNavbar"
            aria-controls="offcanvasNavbar"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon" />
          </button>

          <a href="#"><h4>MAISON ROMA</h4></a>

          <a className="navbar-brand" href="#">Contatti</a>
          <a href="#"><i className="bi bi-heart"></i></a>

          <div
            className="offcanvas offcanvas-start"
            tabIndex="-1"
            id="offcanvasNavbar"
            aria-labelledby="offcanvasNavbarLabel"
          >
            <div className="offcanvas-header">
              <h5 className="offcanvas-title" id="offcanvasNavbarLabel"></h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="offcanvas"
                aria-label="Close"
              />
            </div>
            <div className="offcanvas-body">
              <ul className="navbar-nav justify-content-end flex-grow-1 pe-3">
                <li className="nav-item">
                  <li className="nav-item">
                    <a className="nav-link" href="#">Regali Maison Roma</a>
                  </li>
                  < a className="nav-link active" aria-current="page" href="#">Donna</a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="#">Uomo</a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="#">Novità</a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="#">Bambino </a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="#">Borse</a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="#">Gioielli & Orologi</a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="#"><span>Servizi</span></a>
                </li>

                <div>

                  <li className="nav-item">
                    <a className="nav-link" href="#">Ricerca Negozio</a>
                  </li>
                  <li className="nav-item">
                    <a className="nav-link" href="#">Effetua il login</a>
                  </li>
                  <li className="nav-item">
                    <a className="nav-link" href="#">I miei Ordini</a>
                  </li>
                  <li className="nav-item">
                    <a className="nav-link" href="#">Assistenza</a>
                  </li>
                </div>
              </ul>
            </div>
          </div>
        </div>
      </nav>
      <img src="..." class="img-fluid" alt="..."></img>


      <main>
        <div class="card" style="width: 18rem;">
          <img src="..." class="card-img-top" alt="..."></img>
          <div class="card-body">
            <h5 class="card-title">Card title</h5>
            <p class="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
            <a href="#" class="btn btn-primary">Go somewhere</a>
          </div>
        </div>






      </main >
    </>
  )
}

export default App;


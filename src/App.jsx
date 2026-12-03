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
          <a href="#"><i className="bi bi-person"></i></a>
          <a href="#"><i className="bi bi-search"></i></a>
          <a href="#"><i className="bi bi-bag"></i></a>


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
                  <a className="nav-link" href="#">Regali Maison Roma</a>
                </li>
                <li className="nav-item">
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
                    <a className="nav-link" href="#">Preferiti</a>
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



      <main>
        <hr />
        <div className="card" style={{ width: "18rem", marginTop: "80px" }}>
          <div className="card-body">
            <h5 className="card-title">Card title</h5>
            <p className="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
            <a href="#" className="btn btn-primary">Go somewhere</a>
          </div>
        </div>
        <hr />
      </main >


      <footer>
        <div>

          <h5> AGGIORNAMENTI MAISON ROMA </h5>
          <p>Ricevi aggiornamenti sulle ultime novità della Maison.</p>
          <p>Accedi o registrati</p>

          <h5>SERVE AIUTO?</h5>
          <p>FAQ</p>
          <p>Consegan e Spedizioni</p>
          <p>Cambi e Resi</p>

          <h5>INFORMAZIONI AZIENDALI</h5>
          <p>Maison Roma</p>
          <p>Lavora con noi</p>
          <p>Area Legale</p>
          <p>Accessibilità</p>

          <h5>INFORMATIVA</h5>
          <p>Politica sui Cookie</p>
          <p>Impostazioni Cookie</p>
          <p>Vulnerability Disclosure Policy</p>

          <h5>RESTA CONNESSO</h5>
          <p>Iscriviti alle newsletter di Maison Roma e scopri le ultime novità, tra cui i pre-lanci in esclusiva online e le nuove collezioni.
          </p>
        </div>


      </footer>
    </>
  )
}

export default App;


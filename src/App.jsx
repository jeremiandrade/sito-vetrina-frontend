function App() {
  return (
    <>

      <nav className="navbar bg-body-tertiary fixed-top">
        <div className="container-fluid position-relative mt-3">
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

          <a href="#" className="title position-absolute start-50 translate-middle-x "><h4>MAISON ROMA</h4></a>

          <div className=" icons d-flex gap-4 ms-auto" style={{ marginRight: "120px" }}>
            <a href="#"><i class="bi bi-heart"></i></a>
            <a href="#"><i className="bi bi-person"></i></a>
            <a href="#"><i className="bi bi-search"></i></a>
            <a href="#"><i className="bi bi-bag"></i></a>
          </div>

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
          <img src="https://media.gucci.com/style/HEXFBFBFB_South_0_160_640x640/1787736611/839155_FAEOF_9745_001_072_0050_Light.jpg" alt="bag" />
          <p className="card-text"></p>
          <div className="card-body">
            <h5 className="card-title"><span>Borsa a tracolla Ophidia misura piccola</span></h5>
            <span>€ 1.450</span>

          </div>
        </div>
        <hr />
      </main >


      <footer className="container-fluid">
        <div className="col-12 col-md text-center mt-5">
          <h6 className=" mb-3">AGGIORNAMENTI MAISON ROMA</h6>
          <p>Ricevi aggiornamenti sulle ultime novità della Maison.</p>
          <a href="#">Accedi o </a>
          <a href="#">Registrati</a>
        </div>

        <div className="info row" style={{ marginTop: "150px" }}>
          <div className="col-12 col-md">
            <h6 className=" mb-3">SERVE AIUTO</h6>
            <div className="d-flex flex-column gap-2">
              <a href="#">FAQ</a>
              <a href="#">Consegna e Spedizioni</a>
              <a href="#">Cambi e Resi</a>
            </div>
          </div>

          <div className="col-12 col-md">
            <h6 className="mb-3">INFORMAZIONI AZIENDALI</h6>
            <div className="d-flex flex-column gap-2">
              <a href="#">Maison Roma</a>
              <a href="#">Lavora con noi</a>
              <a href="#">Area Legale</a>
              <a href="#">Accessibilità</a>
            </div>
          </div>

          <div className="col-12 col-md">
            <h6 className="mb-3">INFORMATIVA</h6>
            <div className="d-flex flex-column gap-2">
              <a href="#">Politica sui Cookie</a>
              <a href="#">Impostazioni Cookie</a>
              <a href="#">Vulnerability Disclosure Policy</a>
            </div>
          </div>

          <div className="col-12 col-md">
            <h6 className="mb-3">RESTA CONNESSO</h6>
            <p>
              Iscriviti alle <a href="#">newsletter</a> di Maison Roma e scopri le ultime novità, tra
              cui i pre-lanci in esclusiva online e le nuove collezioni.
            </p>
          </div>
        </div>
      </footer>
    </>
  )
}

export default App;


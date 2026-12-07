
import { NavLink } from "react-router-dom";

export default function HeaderPage() {
    return (
        <header>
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

                    <NavLink to="/" className="title position-absolute start-50 translate-middle-x">
                        <h4>MAISON ROMA</h4>
                    </NavLink>

                    <div className="icons d-flex gap-4 ms-auto" style={{ marginRight: "120px" }}>
                        <NavLink to="/"><i className="bi bi-heart"></i></NavLink>
                        <NavLink to="/"><i className="bi bi-person"></i></NavLink>
                        <NavLink to="/"><i className="bi bi-search"></i></NavLink>
                        <NavLink to="/"><i className="bi bi-bag"></i></NavLink>
                    </div>

                    <div
                        className="offcanvas offcanvas-start"
                        tabIndex="-1"
                        id="offcanvasNavbar"
                        aria-labelledby="offcanvasNavbarLabel"
                    >
                        <div className="offcanvas-header">
                            <h5 className="offcanvas-title" id="offcanvasNavbarLabel">MAISON ROMA</h5>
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
                                    <NavLink className="nav-link" to="/" data-bs-dismiss="offcanvas">
                                        Regali Maison Roma
                                    </NavLink>
                                </li>

                                <li className="nav-item">
                                    <a
                                        className="nav-link d-flex justify-content-between align-items-center"
                                        data-bs-toggle="collapse"
                                        href="#brandCollapse"
                                        role="button"
                                        aria-expanded="false"
                                        aria-controls="brandCollapse"
                                    >
                                        <span>Brand</span>
                                        <i className="bi bi-chevron-down" />
                                    </a>


                                    <div className="collapse" id="brandCollapse">
                                        <ul className="navbar-nav ms-3 mt-1">
                                            <li className="nav-item">
                                                <NavLink className="nav-link py-1" to="/gucci">
                                                    Gucci
                                                </NavLink>
                                            </li>
                                            <li className="nav-item">
                                                <NavLink className="nav-link py-1" to="/dior">
                                                    Dior
                                                </NavLink>
                                            </li>
                                            <li className="nav-item">
                                                <NavLink className="nav-link py-1" to="/fendi">
                                                    Fendi
                                                </NavLink>
                                            </li>
                                            <li className="nav-item">
                                                <NavLink className="nav-link py-1" to="/louisVuitton">
                                                    Louis Vuitton
                                                </NavLink>
                                            </li>
                                            <li className="nav-item">
                                                <NavLink className="nav-link py-1" to="/ysl">
                                                    YSL
                                                </NavLink>
                                            </li>
                                        </ul>
                                    </div>
                                </li>

                                <li className="nav-item">
                                    <NavLink className="nav-link" to="/" data-bs-dismiss="offcanvas">
                                        Donna
                                    </NavLink>
                                </li>
                                <li className="nav-item">
                                    <NavLink className="nav-link" to="/" data-bs-dismiss="offcanvas">
                                        Uomo
                                    </NavLink>
                                </li>
                                <li className="nav-item">
                                    <NavLink className="nav-link" to="/" data-bs-dismiss="offcanvas">
                                        Bambino
                                    </NavLink>
                                </li>
                                <li className="nav-item">
                                    <NavLink className="nav-link" to="/" data-bs-dismiss="offcanvas">
                                        Borse
                                    </NavLink>
                                </li>
                                <li className="nav-item">
                                    <NavLink className="nav-link" to="/" data-bs-dismiss="offcanvas">
                                        Gioielli & Orologi
                                    </NavLink>
                                </li>
                                <li className="nav-item">
                                    <NavLink className="nav-link" to="/" data-bs-dismiss="offcanvas">
                                        <span>Servizi</span>
                                    </NavLink>
                                </li>

                                <div className="mt-3">
                                    <li className="nav-item">
                                        <NavLink className="nav-link" to="/" data-bs-dismiss="offcanvas">
                                            Ricerca Negozio
                                        </NavLink>
                                    </li>
                                    <li className="nav-item">
                                        <NavLink className="nav-link" to="/" data-bs-dismiss="offcanvas">
                                            Preferiti
                                        </NavLink>
                                    </li>
                                    <li className="nav-item">
                                        <NavLink className="nav-link" to="/" data-bs-dismiss="offcanvas">
                                            Effetua il login
                                        </NavLink>
                                    </li>
                                    <li className="nav-item">
                                        <NavLink className="nav-link" to="/" data-bs-dismiss="offcanvas">
                                            I miei Ordini
                                        </NavLink>
                                    </li>
                                    <li className="nav-item">
                                        <NavLink className="nav-link" to="/" data-bs-dismiss="offcanvas">
                                            Assistenza
                                        </NavLink>
                                    </li>
                                </div>
                            </ul>
                        </div>
                    </div>
                </div>
                <hr />
            </nav>
        </header>
    );
}
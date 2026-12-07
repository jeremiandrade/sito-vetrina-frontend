export default function FooterPage() {
    return (
        <footer className="container-fluid">
            <hr />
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
    )
}
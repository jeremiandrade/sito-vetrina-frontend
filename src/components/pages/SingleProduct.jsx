
import { useParams } from "react-router-dom"
import { products } from "../products"
import { NavLink } from "react-router-dom"
export default function SingleProduct() {

    const { id } = useParams()


    // Recupero l'id dall'URL (arriva come stringa, es. "12") e lo converto in numero con Number(id)
    // per trovare l'unico prodotto corrispondente tramite .find()
    const productDetail = products.find((item) => item.id === Number(id))


    // Se l'id non corrisponde a nessun articolo (product === undefined),
    // mostro un messaggio di errore ed evito il crash del componente
    if (!productDetail) {
        return (
            <div className=" notFound container text-center">
                <h2>Prodotto non trovato</h2>
                <NavLink to="/" className="btn btn-dark mt-3">
                    Torna alla HomePage 🏠
                </NavLink>
            </div>
        )
    }
    //crea un nuovo array tenendo solo gli elementi dove entrambe le condizioni sono vere
    const midProduct = products.filter((product) => product.brand === productDetail.brand && product.id !== productDetail.id).slice(0, 10)

    // 5 prodotti superiori
    const upProduct = midProduct.slice(0, 5)

    // 5 prodotti inferiori
    const underProduct = midProduct.slice(5, 10)



    return (
        <>

            <div className="container d-flex ">

                <img className="image" style={{ width: "50rem", height: "40rem", backgroundColor: "#f8f9fa", marginTop: "50px" }}
                    src={productDetail.image}
                    alt={productDetail.title}
                />
                <div className="d-flex flex-column p-5">
                    <p className="text-secondary" style={{ marginBottom: "50px" }}>
                        <small>Home / {productDetail.brand} / {productDetail.category}</small>
                    </p>

                    <div className="d-flex justify-content-between align-items-center ">
                        <h4>
                            <strong>{productDetail.category}</strong>
                        </h4>
                        <p className="p"><i class="bi bi-heart"></i></p>
                    </div>
                    <p className="text-secondary"><small>{productDetail.title}</small></p>
                    <p>
                        <strong>{productDetail.price} €</strong>
                    </p>

                    <button className="button mb-2 mt-2 bg-dark text-white rounded-1 py-2">
                        <span>
                            <small><strong>AGGIUNGI ALLA SHOPPING BAG</strong></small>
                        </span>
                    </button>

                    <div className="d-flex gap-2 mt-1">
                        <button className="rounded-1 bg-white border border-dark py-2 flex-fill">
                            <span>Acquista con <i className="bi bi-apple"></i>Pay</span>
                        </button>
                        <button
                            type="button"
                            className="bg-white border border-dark rounded-1 py-2 flex-fill d-flex align-items-center justify-content-center gap-1"
                            style={{ height: "42px" }}
                        >
                            <i className="bi bi-paypal text-primary"></i>
                            <span className="fw-bold" style={{ color: "#003087" }}>Pay</span>
                            <span className="fw-bold" style={{ color: "#0079C1" }}>Pal</span>
                        </button>
                    </div>
                    <p className="description mt-5 mb-1">
                        <strong>DESCRIZIONE DEL PRODOTTO</strong>
                    </p>
                    <p className="P">
                        <small>{productDetail.description}</small>
                    </p>

                    <div className="accordion accordion-flush mt-3 border-top border-bottom" id="accordionFlushExample">
                        <div className="accordion-item">
                            <h2 className="accordion-header">
                                <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#flush-collapseOne" aria-expanded="false" aria-controls="flush-collapseOne">
                                    <strong>Spedizione e resi</strong>
                                </button>
                            </h2>
                            <div id="flush-collapseOne" class="accordion-collapse collapse" data-bs-parent="#accordionFlushExample">
                                <div className="accordion-body">Spedizione espressa tracciabile e assicurata in tutta Italia in 2/4 giorni lavorativi. Hai 14 giorni dalla consegna per richiedere il reso o il cambio, purché l'articolo sia integro, non utilizzato e nella confezione originale.</div>
                            </div>
                        </div>
                        <div className="accordion-item">
                            <h2 className="accordion-header">
                                <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#flush-collapseTwo" aria-expanded="false" aria-controls="flush-collapseTwo">
                                    <strong>Autenticità e confezione</strong>
                                </button>
                            </h2>
                            <div id="flush-collapseTwo" className="accordion-collapse collapse" data-bs-parent="#accordionFlushExample">
                                <div className="accordion-body">Ogni articolo viene verificato prima della spedizione e consegnato con la sua confezione protettiva e dustbag originale (quando prevista dal brand), accuratamente imballato per il trasporto.</div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>


            {midProduct.length > 0 ? (
                <div className="container">
                    <hr className=" border border-dark mt-4" />
                    <h5 className="title mt-4">
                        <small>
                            <strong>POTREBBE PIACERTI ANCHE</strong>
                        </small>
                    </h5>


                </div>
            ) : null}







        </>
    )
}
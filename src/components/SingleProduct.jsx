
import { useParams } from "react-router-dom"
import { products } from "./products"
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
            <div className="container my-5 text-center">
                <h2>Prodotto non trovato</h2>
                <NavLink to="/" className="btn btn-dark mt-3">
                    Torna alla Home 🏠
                </NavLink>
            </div>
        )
    }



    return (
        <>
            <div className="container my-5">
                <div className="card" style={{ width: "20rem" }}>
                    <img
                        src={productDetail.image}
                        className="card-img-top"
                        alt={productDetail.title}
                    />
                    <div className="card-body">
                        <h5 className="card-title">{productDetail.title}</h5>
                        <p className="card-text">{productDetail.price}€</p>
                    </div>
                </div>
            </div>
        </>
    )
}
import { products } from "./products";
import { NavLink } from "react-router-dom";
export default function HomePage() {
    return (
        <>


            <main className="container" style={{ marginTop: "80px" }}>
                <div className="row g-5">
                    {
                        products.map((product) => (
                            <div key={product.id} className="col-6 col-md-4 col-lg-3">
                                <NavLink to={`/product/${product.id}`} >
                                    <div className="card h-100">
                                        <img src={product.image}
                                            alt={product.title}
                                            className=" img p-3 bg-white"
                                        />
                                        <div className="card-body p-3">
                                            <h5><span>{product.title}</span></h5>
                                            <p ><span>{product.price}€</span></p>

                                        </div>
                                    </div>
                                </NavLink>
                            </div>
                        ))}
                </div>
            </main >


        </>
    )
}
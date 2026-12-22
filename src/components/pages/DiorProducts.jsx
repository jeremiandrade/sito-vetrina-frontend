import { products } from "../products"
export default function DiorProducts() {


    //Filtra l'array dei prodotti tenendo solo quelli del brand Dior (ignorando maiuscole e spazi)
    const diorProducts = products.filter(
        (dior) => dior.brand.toLowerCase().trim() === "dior")


    return (
        <>
            <main className="container mb-5" style={{ marginTop: "80px" }}>
                <div className="row g-5">
                    {
                        diorProducts.map((product) => (
                            <div key={product.id} className="col-6 col-md-4 col-lg-3">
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
                            </div>
                        ))}
                </div>
            </main >

        </>
    )
}
import { BrowserRouter, Routes, Route, Outlet } from "react-router-dom";
import HomePage from "./components/HomePage";
import GucciProducts from "./components/pages/GucciProducts";
import FendiProducts from "./components/pages/FendiProducts";
import LvProducts from "./components/pages/LvProducts";
import YslProducts from "./components/pages/YslProducts";
import DiorProducts from "./components/pages/DiorProducts"
import HeaderPage from "./components/HeaderPage";
import FooterPage from "./components/FooterPage";
import SingleProduct from "./components/pages/SingleProduct";
function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route
            element={
              <>
                <HeaderPage />
                <main style={{ paddingTop: "100px" }}>
                  <Outlet />
                </main>
                <FooterPage />
              </>
            }
          >
            <Route path="/" element={<HomePage />} />
            <Route path="/gucci" element={<GucciProducts />} />
            <Route path="/fendi" element={<FendiProducts />} />
            <Route path="/louisVuitton" element={<LvProducts />} />
            <Route path="/ysl" element={<YslProducts />} />
            <Route path="/dior" element={<DiorProducts />} />
            <Route path="/product/:id" element={<SingleProduct />} />
          </Route>
        </Routes>
      </BrowserRouter>



    </>
  )
}

export default App;


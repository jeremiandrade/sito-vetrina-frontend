import { BrowserRouter, Routes, Route, Outlet } from "react-router-dom";
import HomePage from "./components/HomePage";
import GucciProducts from "./components/GucciProducts";
import FendiProducts from "./components/FendiProducts";
import LvProducts from "./components/LvProducts";
import YslProducts from "./components/YslProducts";
import DiorProducts from "./components/DiorProducts"
import HeaderPage from "./components/HeaderPage";
import FooterPage from "./components/FooterPage";
import SingleProduct from "./components/SingleProduct";
function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route
            element={
              <>
                <HeaderPage />
                <Outlet />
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


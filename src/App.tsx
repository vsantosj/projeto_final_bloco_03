import { BrowserRouter, Route, Routes } from "react-router-dom";

import DeleteCategory from "./components/category/deletecategory/deleteCategory";
import FormCategory from "./components/category/formcategory/FormCategory";
import ListCategory from "./components/category/listCategory/ListCategory";
import Footer from "./components/footer/Footer";
import Navbar from "./components/navbar/Navbar";
import Home from "./pages/home/Home";

function App() {
  return (
    <>
      <BrowserRouter>
        <Navbar />
        <div className="min-h-[80vh]">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/home" element={<Home />} />
            <Route path="/categorias" element={<ListCategory />} />
            <Route path="/cadastrarcategoria" element={<FormCategory />} />
            <Route path="/editarcategoria/:id" element={<FormCategory />} />
            <Route path="/deletarcategoria/:id" element={<DeleteCategory />} />
          </Routes>
        </div>
        <Footer />
      </BrowserRouter>
    </>
  );
}

export default App;

import { Link } from "react-router-dom";

function Navbar() {
  return (
    <>
      <header className="flex w-full justify-center bg-red-600 py-4 font-bold text-white">
        <nav className="container mx-8 flex justify-between text-lg">
          <Link to="/home" className="text-2xl font-bold">
            Farmácia da Vivi
          </Link>
          <ul className="flex gap-2">
            <li>
              <Link to="/categorias" className="hover:underline">
                Categorias
              </Link>
            </li>
            <li>
              <Link to="/cadastrarCategoria" className="hover:underline">
                Cadastrar categoria
              </Link>
            </li>
          </ul>
        </nav>
      </header>
    </>
  );
}

export default Navbar;

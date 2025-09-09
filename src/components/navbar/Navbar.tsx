function Navbar() {
  return (
    <>
      <header className="flex w-full justify-center bg-red-600 py-4 font-bold text-white">
        <nav className="container mx-8 flex justify-between text-lg">
          Farmácia da Vivi
          <ul className="gap- flex">
            <li>Categorias</li>
          </ul>
        </nav>
      </header>
    </>
  );
}

export default Navbar;

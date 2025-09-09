function Home() {
  return (
    <>
      <main className="flex justify-center bg-white py-20">
        <div className="container grid grid-cols-2 items-center text-blue-950">
          <section className="flex flex-col items-start justify-center gap-4 p-8">
            <h2 className="text-5xl font-bold">Seja Bem Vinde!</h2>
            <p className="text-xl">Farmacia da Vivi</p>
            <div className="text-blue-900transition-colors cursor-pointer rounded border-2 border-solid border-e-blue-950 px-4 py-2 duration-300 hover:bg-blue-950 hover:text-amber-50">
              Nova Categoria
            </div>
          </section>
          <section className="flex justify-center p-8">
            <img
              src="https://ik.imagekit.io/ujbdritq2/farmacia%20(2).png?updatedAt=1757421327224"
              alt="Imagem Página Home"
              className="h-auto w-full max-w-lg"
            />
          </section>
        </div>
      </main>
    </>
  );
}

export default Home;

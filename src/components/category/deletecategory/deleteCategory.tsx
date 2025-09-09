import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ClipLoader } from "react-spinners";

import type Category from "../../../Models/Category";
import { find, remove } from "../../../services/Service";

function DeleteCategory() {
  const navigate = useNavigate();

  const [category, setCategory] = useState<Category>({
    id: 0,
    name: "",
    description: "",
    type: "",
    isActive: true,
  });
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const { id } = useParams<{ id: string }>();

  async function findById(id: string) {
    try {
      await find(`/categorias/${id}`, setCategory);
    } catch {
      alert("Categoria não encontrada.");
      navigate("/categorias");
    }
  }

  useEffect(() => {
    if (id !== undefined) {
      findById(id);
    }
  }, [id]);

  function back() {
    navigate("/categorias");
  }

  async function deleteCategory() {
    setIsLoading(true);

    try {
      await remove(`/categorias/${id}`);
      alert("Categoria apagada com sucesso!");
    } catch (error: any) {
      console.error(error);
      alert("Erro ao apagar a categoria!");
    } finally {
      setIsLoading(false);
      back();
    }
  }

  return (
    <main className="container mx-auto w-1/3">
      <h1 className="my-4 text-center text-4xl">Deletar Categoria</h1>
      <h2 className="mb-4 text-center font-semibold">
        Você tem certeza de que deseja apagar a categoria a seguir?
      </h2>
      <article className="flex flex-col justify-between overflow-hidden rounded-2xl border">
        <header className="bg-indigo-600 px-6 py-2 text-2xl font-bold text-white">
          {category.name}
        </header>
        <p className="h-full bg-slate-200 p-8 text-3xl">
          {category.description}
        </p>
        <section className="flex">
          <button
            className="w-full bg-red-400 py-2 text-slate-100 hover:bg-red-600"
            onClick={back}
          >
            Não
          </button>
          <button
            className="flex w-full items-center justify-center bg-indigo-400 text-slate-100 hover:bg-blue-950"
            onClick={deleteCategory}
          >
            {isLoading ? (
              <ClipLoader color="#fff" size={24} />
            ) : (
              <span>Sim</span>
            )}
          </button>
        </section>
      </article>
    </main>
  );
}

export default DeleteCategory;

import { type ChangeEvent, type FormEvent, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ClipLoader } from "react-spinners";

import type Category from "../../../Models/Category";
import { create, find, update } from "../../../services/Service";

function FormCategory() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();

  const [category, setCategory] = useState<Category>({
    id: 0,
    name: "",
    description: "",
    type: "",
    isActive: true,
  });

  const [isLoading, setIsLoading] = useState<boolean>(false);

  async function findById(id: string) {
    try {
      await find(`/categorias/${id}`, setCategory);
    } catch {
      alert(`Categoria com ID: ${id} não encontrada!`);
      navigate("/categorias");
    }
  }

  useEffect(() => {
    if (id !== undefined) {
      findById(id);
    }
  }, [id]);

  function updateState(e: ChangeEvent<HTMLInputElement>) {
    const { name, value, type, checked } = e.target;
    setCategory({
      ...category,
      [name]: type === "checkbox" ? checked : value,
    });
  }

  function back() {
    navigate("/categorias");
  }

  async function createNewCategory(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsLoading(true);

    try {
      if (id !== undefined) {
        await update("/categorias", category, setCategory);
        alert("Categoria atualizada com sucesso!");
      } else {
        await create("/categorias", category, setCategory);
        alert("Categoria cadastrada com sucesso!");
      }
    } catch {
      alert("Erro ao salvar a categoria.");
    } finally {
      setIsLoading(false);
      back();
    }
  }

  return (
    <main className="container mx-auto flex flex-col items-center justify-center">
      <h1 className="my-8 text-center text-4xl">
        {id === undefined ? `Cadastrar Categoria` : `Editar Categoria`}
      </h1>

      <form className="flex w-1/2 flex-col gap-4" onSubmit={createNewCategory}>
        <div className="flex flex-col gap-2">
          <label htmlFor="name">Nome da Categoria</label>
          <input
            type="text"
            placeholder="Nome da categoria"
            name="name"
            className="rounded border-2 border-slate-700 p-2"
            value={category.name}
            onChange={updateState}
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="description">Descrição da Categoria</label>
          <input
            type="text"
            placeholder="Descreva a categoria"
            name="description"
            className="rounded border-2 border-slate-700 p-2"
            value={category.description}
            onChange={updateState}
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="type">Tipo da Categoria</label>
          <input
            type="text"
            placeholder="Ex: Produto, Serviço, etc."
            name="type"
            className="rounded border-2 border-slate-700 p-2"
            value={category.type}
            onChange={updateState}
          />
        </div>

        {id !== undefined && (
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              name="isActive"
              id="isActive"
              checked={category.isActive}
              onChange={updateState}
            />
            <label htmlFor="isActive">Categoria Ativa</label>
          </div>
        )}

        <button
          className="mx-auto flex w-1/2 justify-center rounded bg-blue-950 py-2 text-slate-100 hover:bg-blue-950"
          type="submit"
          disabled={isLoading}
        >
          {isLoading ? (
            <ClipLoader color="#ffffff" size={24} />
          ) : (
            <span>{id === undefined ? `Cadastrar` : `Atualizar`}</span>
          )}
        </button>
      </form>
    </main>
  );
}

export default FormCategory;

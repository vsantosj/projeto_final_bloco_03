import { Link } from "react-router-dom";

import type Category from "../../../Models/Category";

interface CardCategoryProps {
  category: Category;
}

function CardCategory({ category }: CardCategoryProps) {
  const { isActive } = category;

  return (
    <div
      className={`flex flex-col justify-between overflow-hidden rounded-2xl border ${!isActive && "opacity-50"}`}
    >
      <header className="flex items-center justify-between bg-blue-950 px-6 py-0.5 text-base font-bold text-white">
        {category.name}
        <div className="flex items-center gap-2">
          <p className="text-sm font-normal">{category.type}</p>
        </div>
      </header>

      <p className="h-full bg-slate-200 p-8 text-base">
        {category.description}
      </p>

      <div className="flex">
        <Link
          to={`/editarcategoria/${category.id}`}
          className="hover:blue-950 flex w-full items-center justify-center bg-blue-950 py-0.5 text-slate-100"
        >
          <button>Editar</button>
        </Link>
        <Link
          to={`/deletarcategoria/${category.id}`}
          className="flex w-full items-center justify-center bg-red-400 text-slate-100 hover:bg-red-700"
        >
          <button>Deletar</button>
        </Link>
      </div>
    </div>
  );
}

export default CardCategory;

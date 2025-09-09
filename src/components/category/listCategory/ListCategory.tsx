import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { SyncLoader } from "react-spinners";

import type Category from "../../../Models/Category";
import { find } from "../../../services/Service";
import CardCategory from "../cardcategory/CardCategory";

function ListCategory() {
  const navigate = useNavigate();
  const [isLoading, setLoading] = useState<boolean>(false);

  const [category, setCategory] = useState<Category[]>([]);

  async function findCategory() {
    try {
      await find("/categorias", setCategory);
    } catch (error: any) {
      console.log("Erro ao buscar categorias:", error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    findCategory();
  }, []);

  return (
    <>
      {isLoading && (
        <div className="my-8 flex w-full justify-center">
          <SyncLoader color="#312e81" size={32} />
        </div>
      )}
      <div className="my-4 flex w-full justify-center">
        <div className="container flex flex-col">
          {!isLoading && category.length === 0 && (
            <span className="my-8 text-center text-3xl">
              Nenhuma categoria foi encontrada!
            </span>
          )}
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {category.map((category) => (
              <CardCategory key={category.id} category={category} />
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

export default ListCategory;


import { useParams, useNavigate } from "react-router-dom";
import { loadProducts, saveProducts } from "../utils/storage";

export default function Promotions() {
  const { id } = useParams();
  const navigate = useNavigate();

  const products = loadProducts();
  const product = products.find((p) => p.id === Number(id));

  if (!product) return <p>Produto não encontrado</p>;
  const safeProduct = product!; // garante ao TS que o produto existe

  function save(d?: number | null) {
    const updated = products.map((x) =>
      x.id === safeProduct.id ? { ...x, descontoPercent: d ?? null } : x
    );

    saveProducts(updated);
    alert("Promoção atualizada com sucesso!");
    navigate("/produtos");
  }

  return (
    <div className="card p-6 max-w-lg mx-auto">
      <h2 className="text-xl font-semibold mb-4 text-gray-800">
        {safeProduct.nome}
      </h2>

      <label className="text-sm text-gray-500">Desconto (%)</label>
      <input
        defaultValue={safeProduct.descontoPercent ?? ""}
        id="promo"
        className="w-full border rounded px-3 py-2 my-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />

      <div className="flex gap-3 mt-4">
        <button
          onClick={() =>
            save(
              Number(
                (document.getElementById("promo") as HTMLInputElement).value
              ) || null
            )
          }
          className="btn-primary bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
        >
          Salvar
        </button>

        <button
          onClick={() => save(null)}
          className="px-4 py-2 border rounded text-gray-700 hover:bg-gray-100 transition"
        >
          Remover
        </button>
      </div>
    </div>
  );
}

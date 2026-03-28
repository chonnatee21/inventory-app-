import { useState } from "react";
import useInventory from "../hooks/useInventory";

export default function Products() {
  const { products, addProduct, deleteProduct } = useInventory();

  const [name, setName] = useState("");
  const [price, setPrice] = useState(0);
  const [quantity, setQuantity] = useState(0);

  return (
    <div>
      <h2 className="text-3xl font-bold mb-6">Products</h2>

      {/* Form */}
      <div className="bg-white shadow rounded-2xl p-6 mb-6">
        <div className="flex gap-4">
          <input
            className="border p-2 rounded w-full"
            placeholder="Product name"
            onChange={(e) => setName(e.target.value)}
          />

          <input
            type="number"
            className="border p-2 rounded"
            placeholder="Price"
            onChange={(e) => setPrice(Number(e.target.value))}
          />

          <input
            type="number"
            className="border p-2 rounded"
            placeholder="Qty"
            onChange={(e) => setQuantity(Number(e.target.value))}
          />

          <button
            onClick={() => addProduct(name, price, quantity)}
            className="bg-green-500 text-white px-4 rounded hover:bg-green-600"
          >
            Add
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white shadow rounded-2xl p-6">
        <table className="w-full">
          <thead>
            <tr className="border-b text-left">
              <th>Name</th>
              <th>Price</th>
              <th>Qty</th>
              <th></th>
            </tr>
          </thead>

          <tbody>
            {products.map((p) => (
              <tr key={p.id} className="border-b">
                <td>{p.name}</td>
                <td>${p.price}</td>
                <td>{p.quantity}</td>

                <td>
                  <button
                    onClick={() => deleteProduct(p.id)}
                    className="bg-red-500 text-white px-3 py-1 rounded"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
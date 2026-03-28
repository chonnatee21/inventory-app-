export default function Dashboard() {
  return (
    <div>
      <h2 className="text-3xl font-bold mb-6">Dashboard</h2>

      <div className="grid grid-cols-3 gap-6">
        <div className="bg-white shadow rounded-2xl p-6">
          <p className="text-gray-500">Total Products</p>
          <h3 className="text-2xl font-bold">24</h3>
        </div>

        <div className="bg-white shadow rounded-2xl p-6">
          <p className="text-gray-500">Total Stock</p>
          <h3 className="text-2xl font-bold">320</h3>
        </div>

        <div className="bg-white shadow rounded-2xl p-6">
          <p className="text-gray-500">Inventory Value</p>
          <h3 className="text-2xl font-bold">$12,500</h3>
        </div>
      </div>
    </div>
  );
}
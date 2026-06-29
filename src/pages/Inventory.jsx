function Inventory() {
  const products = [
    { name: "Ankara Fabric", qty: 45, status: "Healthy" },
    { name: "Women's Shoes", qty: 8, status: "Low Stock" },
    { name: "Hand Bags", qty: 0, status: "Out of Stock" },
  ];

  return (
    <div>
      <h1 className="text-3xl font-bold">Inventory Management</h1>

      <div className="mt-6 rounded-xl bg-slate-900 p-6">
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-700">
              <th className="py-3 text-left">Product</th>
              <th className="py-3 text-left">Quantity</th>
              <th className="py-3 text-left">Status</th>
            </tr>
          </thead>

          <tbody>
            {products.map((item) => (
              <tr key={item.name}>
                <td className="py-4">{item.name}</td>
                <td>{item.qty}</td>
                <td>{item.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Inventory;

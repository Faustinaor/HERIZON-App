function Sales() {
  return (
    <div>
      <h1 className="text-3xl font-bold">Sales & Expenses</h1>

      <div className="mt-6 rounded-xl bg-slate-900 p-6">
        <input
          placeholder="Product"
          className="w-full rounded p-3 text-white"
        />

        <input
          placeholder="Amount"
          className="mt-4 w-full rounded p-3 text-white"
        />

        <button className="mt-4 rounded bg-purple-600 px-4 py-2">
          Add Sale
        </button>
      </div>
    </div>
  );
}

export default Sales;

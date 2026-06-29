function LocationIntelligence() {
  return (
    <div>
      <h1 className="text-3xl font-bold">Location Intelligence</h1>

      <div className="bg-slate-900 p-6 rounded-xl mt-8">
        <select className="w-full p-3 rounded text-white bg-slate-800">
          <option>Fashion Business</option>
          <option>Provision Store</option>
          <option>Tailoring</option>
          <option>Beauty Business</option>
        </select>

        <button className="mt-4 bg-purple-600 px-4 py-2 rounded-lg">
          Analyze Location
        </button>

        <div className="mt-8">
          <h2 className="text-xl font-semibold text-purple-400">
            Recommended Area
          </h2>

          <p className="mt-3">Market District</p>

          <p className="mt-3 text-slate-400">
            High customer traffic, strong visibility, and proximity to target
            buyers.
          </p>
        </div>
      </div>
    </div>
  );
}

export default LocationIntelligence;

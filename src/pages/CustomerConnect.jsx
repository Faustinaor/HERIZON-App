function CustomerConnect() {
  const opportunities = [
    {
      buyer: "Fashion Buyer Lagos",
      need: "200 units monthly",
      score: "94%",
    },
    {
      buyer: "Event Planner Abuja",
      need: "Tailoring Services",
      score: "89%",
    },
    {
      buyer: "Retail Store Enugu",
      need: "Bulk Fashion Supply",
      score: "91%",
    },
  ];

  return (
    <div>
      <h1 className="text-3xl font-bold">Customer Connect</h1>

      <div className="grid md:grid-cols-3 gap-6 mt-8">
        {opportunities.map((item) => (
          <div key={item.buyer} className="bg-slate-900 rounded-xl p-6">
            <h2 className="font-bold text-lg">{item.buyer}</h2>

            <p className="mt-3 text-slate-400">Need: {item.need}</p>

            <p className="mt-3 text-purple-400">Match Score: {item.score}</p>

            <button className="mt-4 bg-purple-600 px-4 py-2 rounded-lg">
              View Opportunity
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CustomerConnect;

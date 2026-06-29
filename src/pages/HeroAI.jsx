function HeroAI() {
  return (
    <div>
      <h1 className="text-3xl font-bold">HERO AI Advisor</h1>

      <div className="grid gap-6 mt-8">
        <div className="bg-slate-900 rounded-xl p-6">
          <h2 className="text-xl font-semibold text-purple-400">
            Revenue Analysis
          </h2>

          <p className="mt-3 text-slate-300">
            Revenue has increased by 12% this month. Continue promoting your
            best-selling products.
          </p>
        </div>

        <div className="bg-slate-900 rounded-xl p-6">
          <h2 className="text-xl font-semibold text-purple-400">
            Inventory Insight
          </h2>

          <p className="mt-3 text-slate-300">
            Ankara Fabric is projected to run out within 5 days. Restocking is
            recommended.
          </p>
        </div>

        <div className="bg-slate-900 rounded-xl p-6">
          <h2 className="text-xl font-semibold text-purple-400">
            Funding Readiness
          </h2>

          <p className="mt-3 text-slate-300">
            Your business is currently 76% funding ready. Improve record
            consistency to increase eligibility.
          </p>
        </div>
      </div>
    </div>
  );
}

export default HeroAI;

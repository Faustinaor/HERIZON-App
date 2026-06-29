function FundingProfile() {
  return (
    <div>
      <h1 className="text-3xl font-bold">Funding Profile</h1>

      <div className="grid md:grid-cols-3 gap-6 mt-8">
        <div className="bg-slate-900 p-6 rounded-xl">
          <h3 className="text-slate-400">Funding Readiness</h3>

          <p className="text-4xl font-bold text-purple-400 mt-3">76%</p>
        </div>

        <div className="bg-slate-900 p-6 rounded-xl">
          <h3 className="text-slate-400">Business Health</h3>

          <p className="text-4xl font-bold text-green-400 mt-3">82%</p>
        </div>

        <div className="bg-slate-900 p-6 rounded-xl">
          <h3 className="text-slate-400">Transaction Records</h3>

          <p className="text-4xl font-bold mt-3">324</p>
        </div>
      </div>

      <div className="bg-slate-900 rounded-xl p-6 mt-8">
        <h2 className="text-xl font-semibold text-purple-400">
          AI Recommendation
        </h2>

        <p className="mt-4 text-slate-300">
          Maintain accurate business records for the next 3 months and reduce
          inventory shortages to improve loan and grant eligibility.
        </p>
      </div>
    </div>
  );
}

export default FundingProfile;

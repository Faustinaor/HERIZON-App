function Dashboard() {
  return (
    <div>
      <h1 className="text-3xl font-bold">Welcome Back 👋</h1>

      <p className="mt-2 text-slate-400">
        Here's your business overview today.
      </p>

      <div className="mt-8 grid grid-cols-4 gap-4">
        <div className="rounded-xl bg-slate-900 p-5">
          <h3 className="text-slate-400">Revenue</h3>
          <p className="mt-2 text-2xl font-bold">₦350,000</p>
        </div>

        <div className="rounded-xl bg-slate-900 p-5">
          <h3 className="text-slate-400">Expenses</h3>
          <p className="mt-2 text-2xl font-bold">₦120,000</p>
        </div>

        <div className="rounded-xl bg-slate-900 p-5">
          <h3 className="text-slate-400">Profit</h3>
          <p className="mt-2 text-2xl font-bold text-green-400">₦230,000</p>
        </div>

        <div className="rounded-xl bg-slate-900 p-5">
          <h3 className="text-slate-400">Business Health</h3>

          <p className="mt-2 text-2xl font-bold text-purple-400">82%</p>
        </div>
      </div>

      <div className="mt-8 rounded-xl bg-slate-900 p-6">
        <h2 className="text-xl font-semibold">HERO AI Insight</h2>

        <p className="mt-4 text-slate-300">
          Your Ankara Fabric inventory is projected to run out within 5 days
          based on recent sales patterns. Consider restocking soon.
        </p>
      </div>
    </div>
  );
}

export default Dashboard;

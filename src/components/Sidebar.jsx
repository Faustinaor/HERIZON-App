import { NavLink } from "react-router-dom";

const links = [
  { name: "Dashboard", path: "/" },
  { name: "Sales & Expenses", path: "/sales" },
  { name: "Inventory", path: "/inventory" },
  { name: "HERO AI", path: "/hero-ai" },
  { name: "Customer Connect", path: "/customers" },
  { name: "Location Intelligence", path: "/locations" },
  { name: "Funding Profile", path: "/funding" },
];

function Sidebar() {
  return (
    <aside className="w-72 border-r border-slate-800 bg-slate-900 p-5">
      <h1 className="text-3xl font-bold text-purple-500">HERIZON</h1>

      <p className="mt-2 text-sm text-slate-400">AI Business OS</p>

      <nav className="mt-10 flex flex-col gap-2">
        {links.map((link) => (
          <NavLink
            key={link.path}
            to={link.path}
            className={({ isActive }) =>
              `rounded-lg px-4 py-3 transition ${
                isActive
                  ? "bg-purple-600 text-white"
                  : "text-slate-300 hover:bg-slate-800"
              }`
            }
          >
            {link.name}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}

export default Sidebar;

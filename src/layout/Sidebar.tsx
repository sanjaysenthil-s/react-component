import { NavLink } from "react-router-dom";
import { ChevronDown, ChevronUp } from "lucide-react";
import SSLogo from "../assets/SSLogo";
import { useState } from "react";
import { myComponents } from "../routes/myComponents";

export default function Sidebar() {
  const [open, setOpen] = useState<boolean>(false);
  return (
    <aside className=" sticky top-0 h-dvh w-64 shrink-0 bg-slate-800 text-white shadow-2xl border-2 border-transparent p-8 overflow-auto scrollbar-thin">
      <SSLogo />
      <nav className="flex flex-col items-start justify-center gap-2">
        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive ? "text-amber-400" : "text-white"
          }
        >
          Home
        </NavLink>
        <div className="flex flex-col">
          <div className="flex flex-row gap-2">
            <NavLink
              to="/react-component"
              className={({ isActive }) =>
                isActive ? "text-amber-400" : "text-white"
              }
            >
              React Component
            </NavLink>
            <button
              type="button"
              onClick={() => setOpen((prev) => !prev)}
              className="cursor-pointer"
            >
              {open ? <ChevronUp size={22} /> : <ChevronDown size={22} />}
            </button>
          </div>
          {open &&
            myComponents.map((item) => (
              <NavLink
                to={"/react-component/" + item.path}
                key={item.name}
                className={({ isActive }) =>
                  `${isActive ? "text-amber-400" : "text-white"} ml-3`
                }
              >
                {item.name}
              </NavLink>
            ))}
        </div>
      </nav>
    </aside>
  );
}

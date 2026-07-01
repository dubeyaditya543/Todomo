import { MenuIcon, PlusIcon } from "lucide-react";
import { LinkBtn } from "./LinkBtn.tsx";
import { SidebarFooter } from "./SidebarFooter.tsx";
import { NavLink } from "react-router-dom";

const links = [
  { pathName: "all", path: "/todos" },
  { pathName: "today", path: "/todos/today" },
  { pathName: "upcoming", path: "/todos/upcoming" },
];

const tags = ["Tag1", "Tag2", "Tag3", "Tag4", "Tag5"];

export const Sidebar = () => {
  return (
    <div className="h-full flex-[1.2] min-w-60 max-w-70 rounded-2xl p-5 bg-[#111217] border border-[#222631] shadow-xl flex flex-col">
      <div className="flex flex-col h-full justify-between w-full">
        <div>
          <div className="flex items-center justify-between w-full mb-6">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#ff5b4f] shadow-md shadow-[#ff5b4f]/30"></span>
              <h1 className="font-semibold text-lg text-slate-200 tracking-tight">Todomo</h1>
            </div>
            <button className="p-1.5 rounded-lg text-slate-400 hover:bg-[#1b1d24] hover:text-slate-200 transition-colors duration-150 cursor-pointer">
              <MenuIcon size={18} />
            </button>
          </div>

          <div className="mt-4">
            <NavLink
              to="/todos/create-todo"
              className="flex gap-2 items-center justify-center bg-[#ff5b4f] text-white font-semibold shadow-lg shadow-[#ff5b4f]/10 rounded-xl px-4 py-3 w-full hover:bg-[#e44232] active:scale-[0.98] transition-all duration-200 text-sm hover:cursor-pointer"
            >
              <PlusIcon size={16} strokeWidth={3} />
              <span>Create task</span>
            </NavLink>
          </div>

          <div className="flex flex-col gap-1.5 mt-8">
            <h2 className="px-3.5 text-[11px] font-bold uppercase tracking-wider text-slate-500">Tasks</h2>
            <div className="flex flex-col gap-1 mt-2">
              {links.map((link) => (
                <LinkBtn key={link.path} pathName={link.pathName} path={link.path} />
              ))}
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-1.5">
            <h2 className="px-3.5 text-[11px] font-bold uppercase tracking-wider text-slate-500">Tags</h2>
            <div className="flex flex-wrap gap-2 px-1 mt-2">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="bg-[#222631]/50 border border-slate-700/30 text-slate-300 rounded-xl px-3 py-1.5 text-xs font-medium hover:bg-[#222631] cursor-pointer transition-all duration-150"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        </div>
        <SidebarFooter />
      </div>
    </div>
  );
};


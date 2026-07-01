import { NavLink } from "react-router-dom";
import { Inbox, CalendarDays, Calendar } from "lucide-react";

export const LinkBtn = ({ pathName, path }: { pathName: string; path: string }) => {
  const getIcon = () => {
    switch (pathName.toLowerCase()) {
      case "all":
        return <Inbox size={18} className="text-[#ff5b4f]" />;
      case "today":
        return <CalendarDays size={18} className="text-emerald-400" />;
      case "upcoming":
        return <Calendar size={18} className="text-indigo-400" />;
      default:
        return null;
    }
  };

  return (
    <NavLink
      to={path}
      className={({ isActive }) =>
        `flex items-center gap-3 px-3.5 py-2.5 rounded-xl capitalize text-sm font-medium transition-all duration-200 ${
          isActive
            ? "bg-[#222631] text-slate-100 shadow-md border border-slate-700/30"
            : "text-slate-400 hover:bg-[#1b1d24] hover:text-slate-200"
        }`
      }
    >
      {getIcon()}
      <span>{pathName}</span>
    </NavLink>
  );
};
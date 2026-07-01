import { Settings } from "lucide-react";

export const SidebarFooter = () => {
  return (
    <div className="pt-4 border-t border-[#222631]">
      <button
        className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-slate-400 font-medium hover:bg-[#1b1d24] hover:text-slate-200 transition-all duration-200 cursor-pointer"
      >
        <Settings size={18} />
        <span className="text-sm">Settings</span>
      </button>
    </div>
  );
};


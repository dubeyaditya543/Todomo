import { Sidebar } from "../components/Sidebar.tsx";
import { Outlet } from "react-router-dom";
import { EditPanel } from "../components/EditPanel.tsx";

export default function Layout() {
  return (
    <div className="w-full h-screen p-3 flex gap-4 overflow-hidden bg-[#0d0e12]">
      <Sidebar />
      <div className="flex-3/8 min-w-0 h-full flex flex-col">
        <Outlet />
      </div>
      <EditPanel />
    </div>
  );
}

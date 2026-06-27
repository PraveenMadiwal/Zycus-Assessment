import { useState } from "react";
import Sidebar from "../sidebar/Sidebar";
import Navbar from "./Navbar";

export default function DashboardLayout({
  children,
  searchValue,
  onSearchChange,
  notificationCount,
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-100 overflow-x-hidden flex flex-col md:flex-row">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="flex flex-col flex-1">
        <Navbar
          searchValue={searchValue}
          onSearchChange={onSearchChange}
          notificationCount={notificationCount}
          onToggleSidebar={() => setSidebarOpen(true)}
        />

        <main className="flex-1 p-4 md:p-8 overflow-y-auto">{children}</main>
      </div>
    </div>
  );
}
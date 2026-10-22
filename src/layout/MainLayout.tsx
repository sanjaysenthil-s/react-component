import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";

export default function MainLayout() {
  return (
    <div className="flex min-h-dvh">
      <Sidebar />
      <main className="flex-1 p-5 pt-48 bg-blue-50">
        <Outlet />
      </main>
    </div>
  );
}

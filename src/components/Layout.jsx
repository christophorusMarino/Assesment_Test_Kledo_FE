import { Outlet } from "react-router-dom";
import "../App.css";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";

export async function dataLoader() {
  const res = await fetch("data/indonesia_regions.json");
  const data = await res.json();
  return data;
}

export default function Layout() {
  return (
    <>
      <div className="flex h-screen bg-gray-100">
        <Sidebar />

        <div className="flex flex-col flex-1">
          <Topbar />
          <main className="flex-1 p-8 overflow-auto">
            <Outlet />
          </main>
        </div>
      </div>
    </>
  );
}

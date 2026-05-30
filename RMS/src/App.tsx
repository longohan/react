import Sidebar from "./components/Organisms/SideBar/SideBar";
import { Outlet } from "react-router-dom";
export default function App() {


  return (
    <div className="flex w-full h-screen p-4 gap-6 bg-linear-to-tr from-[#E0C3FC] via-[#8EC5FC] to-[#E2F0D9] overflow-hidden">
      <div className="shrink-0">
        <Sidebar />
      </div>
      <main className="flex-1 h-full overflow-y-auto pr-2 flex flex-col gap-6">
        <Outlet />
      </main>
    </div>
  );
}
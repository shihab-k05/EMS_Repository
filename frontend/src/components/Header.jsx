import { FaBars } from "react-icons/fa";

export default function Header({ toggleSidebar }) {
  return (
    <div className="h-16 bg-white shadow flex items-center justify-between px-6 fixed top-0 left-0 right-0 z-10">
      <div className="flex items-center gap-3">
        <button onClick={toggleSidebar} className="text-xl text-gray-600">
          <FaBars />
        </button>
        <h1 className="text-xl font-semibold text-gray-700">Dashboard</h1>
      </div>

      <div className="flex items-center gap-3">
        <span className="text-gray-600">Admin</span>
        <div className="w-8 h-8 rounded-full bg-slate-900 text-white flex items-center justify-center">
          A
        </div>
      </div>
    </div>
  );
}

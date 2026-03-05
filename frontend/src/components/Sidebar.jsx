import {
  FaHome,
  FaUsers,
  FaSignOutAlt,
  FaProjectDiagram,
  FaBuilding,
  FaTasks,
  FaCalendarCheck 
} from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { confirmAlert } from "react-confirm-alert";
import "react-confirm-alert/src/react-confirm-alert.css";

export default function Sidebar({ isOpen }) {
  const navigate = useNavigate();

  function handleLogout() {
    confirmAlert({
      title: "Confirm",
      message: "Are you sure you want to logout?",
      buttons: [
        {
          label: "Yes",
          onClick: () => {
            localStorage.removeItem("token");
            localStorage.removeItem("user");
            toast.success("Logged out");
            navigate("/");
          },
        },
        {
          label: "No",
        },
      ],
    });
  }

  return (
    <div
      className={`bg-slate-900 text-white flex flex-col fixed top-16 left-0 bottom-0 transition-all duration-300
      ${isOpen ? "w-64" : "w-0 overflow-hidden"}`}
    >
      <div className="p-5 text-2xl font-bold border-b border-slate-700">
        EMS
      </div>

      {/* ADMIN NAVIGATION */}
      <nav className="flex-1 p-4 space-y-3">
        <Link
          to="/dashboard"
          className="flex items-center gap-3 p-2 rounded hover:bg-slate-800"
        >
          <FaHome /> Dashboard
        </Link>

        <Link
          to="/dashboard/employees"
          className="flex items-center gap-3 p-2 rounded hover:bg-slate-800"
        >
          <FaUsers /> Employees
        </Link>

        <Link
          to="/dashboard/projects"
          className="flex items-center gap-3 p-2 rounded hover:bg-slate-800"
        >
          <FaProjectDiagram /> Projects
        </Link>

        <Link
          to="/dashboard/departments"
          className="flex items-center gap-3 p-2 rounded hover:bg-slate-800"
        >
          <FaBuilding /> Departments
        </Link>

        <Link
          to="/dashboard/tasks"
          className="flex items-center gap-3 p-2 rounded hover:bg-slate-800"
        >
          <FaTasks /> Tasks
        </Link>


        <Link
          to="/dashboard/attendance"
          className="flex items-center gap-3 p-2 rounded hover:bg-slate-800"
        >
          <FaCalendarCheck /> Attendance
        </Link>
      </nav>

      <div className="p-4 border-t border-slate-700">
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 w-full p-2 rounded hover:bg-red-600"
        >
          <FaSignOutAlt />
          Logout
        </button>
      </div>
    </div>
  );
}

import {
  FiHome,
  FiGrid,
  FiBox,
  FiBarChart2,
  FiSettings,
} from "react-icons/fi";
import { Link, useLocation } from "react-router-dom";

const Footer = () => {
  const location = useLocation();

  const itemClass = (path) =>
    `flex flex-col items-center text-xs ${
      location.pathname === path
        ? "text-indigo-600"
        : "text-gray-500"
    }`;

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t shadow flex justify-around py-2">
      <Link to="/dashboard" className={itemClass("/dashboard")}>
        <FiHome size={22} />
        <span>Dashboard</span>
      </Link>

      <Link to="/tables" className={itemClass("/tables")}>
        <FiGrid size={22} />
        <span>Tables</span>
      </Link>

      <Link to="/inventory" className={itemClass("/inventory")}>
        <FiBox size={22} />
        <span>Inventory</span>
      </Link>

      <Link to="/reports" className={itemClass("/reports")}>
        <FiBarChart2 size={22} />
        <span>Reports</span>
      </Link>

      <Link to="/settings" className={itemClass("/settings")}>
        <FiSettings size={22} />
        <span>Settings</span>
      </Link>
    </div>
  );
};

export default Footer;

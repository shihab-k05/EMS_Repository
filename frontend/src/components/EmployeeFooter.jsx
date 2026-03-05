import { Link, useLocation } from "react-router-dom";
import { FaHome, FaTasks, FaUser } from "react-icons/fa";

const EmployeeFooter = () => {
  const location = useLocation();

  const isActive = (path) =>
    location.pathname === path ? "text-blue-600" : "text-gray-500";

  return (
    <div className="bg-white border-t flex justify-around py-2">
      <Link to="/employee" className="flex flex-col items-center">
        <FaHome />
        <span className="text-xs">Home</span>
      </Link>

      <Link to="/employee/my-tasks" className="flex flex-col items-center">
        <FaTasks />
        <span className="text-xs">Tasks</span>
      </Link>

      <Link to="/employee/profile" className="flex flex-col items-center">
        <FaUser />
        <span className="text-xs">Profile</span>
      </Link>
    </div>
  );
};

export default EmployeeFooter;

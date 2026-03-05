import { FaUsers, FaBuilding, FaUserCheck } from "react-icons/fa";

const Dashboard = () => {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Dashboard</h2>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-5 rounded-xl shadow">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-blue-100 text-blue-600 rounded-full">
              <FaUsers size={22} />
            </div>
            <div>
              <p className="text-gray-500 text-sm">Total Employees</p>
              <h3 className="text-2xl font-bold">25</h3>
            </div>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl shadow">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-green-100 text-green-600 rounded-full">
              <FaBuilding size={22} />
            </div>
            <div>
              <p className="text-gray-500 text-sm">Departments</p>
              <h3 className="text-2xl font-bold">5</h3>
            </div>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl shadow">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-purple-100 text-purple-600 rounded-full">
              <FaUserCheck size={22} />
            </div>
            <div>
              <p className="text-gray-500 text-sm">Active Users</p>
              <h3 className="text-2xl font-bold">10</h3>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
        <div className="bg-white p-5 rounded-xl shadow">
          <h4 className="font-semibold mb-4">Recent Employees</h4>
          <ul className="space-y-3 text-gray-600">
            <li className="flex justify-between">
              <span>John Doe</span>
              <span className="text-sm">HR</span>
            </li>
            <li className="flex justify-between">
              <span>Sarah Khan</span>
              <span className="text-sm">IT</span>
            </li>
            <li className="flex justify-between">
              <span>Ali Raza</span>
              <span className="text-sm">Finance</span>
            </li>
          </ul>
        </div>

        <div className="bg-white p-5 rounded-xl shadow">
          <h4 className="font-semibold mb-4">System Info</h4>
          <p className="text-gray-600 text-sm">
            Employee Management System is running normally.  
            No issues detected.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

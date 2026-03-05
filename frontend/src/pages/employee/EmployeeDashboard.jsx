import axios from "../../services/axios";
import { useEffect, useState } from "react";
import { FaTasks, FaHourglassHalf, FaCheckCircle } from "react-icons/fa";
import { toast } from "react-toastify";

const EmployeeDashboard = () => {
  const token = localStorage.getItem("token");
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    inProgress: 0,
    completed: 0,
  });

  const headers = {
    Authorization: `Bearer ${token}`,
  };

  useEffect(() => {
    axios
      .get("/task/my", { headers })
      .then((res) => {
        const tasks = res.data;

        setStats({
          total: tasks.length,
          pending: tasks.filter((t) => t.Status === "Pending").length,
          inProgress: tasks.filter((t) => t.Status === "In Progress").length,
          completed: tasks.filter((t) => t.Status === "Completed").length,
        });
      });
  }, []);

  const checkIn = () => {
    axios.post(
      "/attendance/check-in",
      {},
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    )
      .then(res => toast.success(res.data.message))
      .catch(err => toast.error(err.response?.data?.message || "Check-in failed"));
  };

  const checkOut = () => {
    axios.post(
      "/attendance/check-out",
      {},
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    )
      .then(res => toast.success(res.data.message))
      .catch(err => toast.error(err.response?.data?.message || "Check-out failed"));
  };


  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold">Dashboard</h2>

      <div className="grid grid-cols-2 gap-4">
        <StatCard title="Total Tasks" value={stats.total} icon={<FaTasks />} />
        <StatCard
          title="Pending"
          value={stats.pending}
          icon={<FaHourglassHalf />}
        />
        <StatCard
          title="In Progress"
          value={stats.inProgress}
          icon={<FaTasks />}
        />
        <StatCard
          title="Completed"
          value={stats.completed}
          icon={<FaCheckCircle />}
        />
      </div>

      <div className="flex gap-4 mt-4">
        <button
          onClick={checkIn}
          className="bg-green-600 text-white px-4 py-2 rounded"
        >
          Check In
        </button>

        <button
          onClick={checkOut}
          className="bg-red-600 text-white px-4 py-2 rounded"
        >
          Check Out
        </button>
      </div>

    </div>


  );
};

const StatCard = ({ title, value, icon }) => (
  <div className="bg-white rounded-xl shadow p-4 flex items-center gap-3">
    <div className="text-blue-600 text-xl">{icon}</div>
    <div>
      <p className="text-sm text-gray-500">{title}</p>
      <p className="text-lg font-bold">{value}</p>
    </div>
  </div>
);

export default EmployeeDashboard;

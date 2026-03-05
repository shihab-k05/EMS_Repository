import axios from "../../services/axios";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

const MyTasks = () => {
  const token = localStorage.getItem("token");
  const [tasks, setTasks] = useState([]);

  const headers = {
    Authorization: `Bearer ${token}`,
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = () => {
    axios
      .get("/task/my", { headers })
      .then((res) => setTasks(res.data))
      .catch(() => toast.error("Failed to load tasks"));
  };

  const updateStatus = (id, status) => {
    axios
      .put(`/task/status/${id}`, { Status: status }, { headers })
      .then(() => {
        toast.success(`Task ${status}`);
        fetchTasks();
      })
      .catch(() => toast.error("Update failed"));
  };

  return (
    <div className="space-y-4">
      {tasks.map((t) => (
        <div
          key={t.Task_Id}
          className="bg-white rounded-xl shadow p-4"
        >
          <h3 className="font-semibold text-lg">{t.Name}</h3>
          <p className="text-sm text-gray-500 mb-2">
            {t.Project}
          </p>

          <span
            className={`inline-block mb-3 px-3 py-1 text-xs rounded-full ${
              t.Status === "Completed"
                ? "bg-green-100 text-green-700"
                : t.Status === "In Progress"
                ? "bg-blue-100 text-blue-700"
                : "bg-yellow-100 text-yellow-700"
            }`}
          >
            {t.Status}
          </span>

          <div className="flex gap-2">
            {t.Status === "Pending" && (
              <button
                onClick={() =>
                  updateStatus(t.Task_Id, "In Progress")
                }
                className="flex-1 bg-blue-600 text-white py-2 rounded-lg"
              >
                Start
              </button>
            )}

            {t.Status === "In Progress" && (
              <button
                onClick={() =>
                  updateStatus(t.Task_Id, "Completed")
                }
                className="flex-1 bg-green-600 text-white py-2 rounded-lg"
              >
                Complete
              </button>
            )}
          </div>
        </div>
      ))}

      {tasks.length === 0 && (
        <p className="text-center text-gray-500">
          No tasks assigned
        </p>
      )}
    </div>
  );
};

export default MyTasks;

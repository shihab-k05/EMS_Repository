import axios from "../../services/axios";
import { useEffect, useState } from "react";
import { FaPlus, FaEdit, FaTrash, FaEye } from "react-icons/fa";
import { toast } from "react-toastify";

const Tasks = () => {
    const token = localStorage.getItem("token");

    const BASE_URL = axios.defaults.baseURL;


    const [Tasks, setTasks] = useState([]);
    const [Employees, setEmployees] = useState([]);
    const [Projects, setProjects] = useState([]);

    const [showModal, setShowModal] = useState(false);
    const [isEdit, setIsEdit] = useState(false);
    const [editId, setEditId] = useState(null);

    const [Name, setName] = useState("");
    const [Description, setDescription] = useState("");
    const [Employee, setEmployee] = useState("");
    const [Project, setProject] = useState("");
    const [Priority, setPriority] = useState("");

    const [Task_File, setTask_File] = useState(null);


    useEffect(() => {
        getTasks();
        getEmployees();
        getProjects();
    }, []);

    const headers = {
        Authorization: `Bearer ${token}`,
    };

    // GET tasks
    const getTasks = () => {
        axios
            .get("/task/getlist", { headers })
            .then((res) => setTasks(res.data))
            .catch(() => toast.error("Failed to load tasks"));
    };

    // GET employees (for dropdown)
    const getEmployees = () => {
        axios
            .get("/employee/getlist", { headers })
            .then((res) => setEmployees(res.data))
            .catch(() => toast.error("Failed to load employees"));
    };

    // GET projects (for dropdown)
    const getProjects = () => {
        axios
            .get("/project/getlist", { headers })
            .then((res) => setProjects(res.data))
            .catch(() => toast.error("Failed to load projects"));
    };

    const handleSave = (e) => {
        e.preventDefault();

        const fd = new FormData();
        fd.append("Name", Name);
        fd.append("Description", Description);
        fd.append("Employee", Employee);
        fd.append("Project", Project);
        fd.append("Priority", Priority);

        if (Task_File) {
            fd.append("file", Task_File);
        }

        const config = {
            headers: {
                Authorization: `Bearer ${token}`,
                "Content-Type": "multipart/form-data",
            },
        };

        axios
            .post("/task/add", fd, config)
            .then(() => {
                toast.success("Task added successfully");
                resetForm();
                getTasks();
            })
            .catch(() => toast.error("Failed to add task"));
    };


    const handleEdit = (t) => {
        setIsEdit(true);
        setEditId(t.Task_Id);
        setName(t.Name);
        setDescription(t.Description);
        setEmployee(t.Employee);
        setProject(t.Project);
        setPriority(t.Priority);
        setShowModal(true);
    };

    const handleDelete = (id) => {
        axios
            .delete(`/task/delete/${id}`, { headers })
            .then(() => {
                toast.success("Task deleted successfully!");
                getTasks();
            })
            .catch(() => toast.error("Failed to delete task"));
    };

    const resetForm = () => {
        setShowModal(false);
        setIsEdit(false);
        setEditId(null);
        setName("");
        setDescription("");
        setEmployee("");
        setProject("");
        setPriority("");
    };

    const getStatusClass = (status) => {
        switch (status) {
            case "Pending":
                return "bg-yellow-100 text-yellow-700";
            case "In Progress":
                return "bg-blue-100 text-blue-700";
            case "Completed":
                return "bg-green-100 text-green-700";
            default:
                return "bg-gray-100 text-gray-700";
        }
    };

    const getPriorityClass = (priority) => {
        switch (priority) {
            case "High":
                return "text-red-500";
            case "Medium":
                return "text-yellow-500";
            case "Low":
                return "text-green-500";
            default:
                return "text-gray-500";
        }
    };

    return (
        <div>
            {/* Header */}
            <div className="flex justify-between mb-6">
                <h2 className="text-2xl font-bold">Tasks</h2>
                <button
                    onClick={() => setShowModal(true)}
                    className="flex items-center gap-2 bg-slate-900 text-white px-4 py-2 rounded hover:bg-slate-800"
                >
                    <FaPlus /> Add Task
                </button>
            </div>

            {/* Table */}
            <div className="bg-white shadow rounded">
                <table className="w-full">
                    <thead className="bg-gray-100">
                        <tr>
                            <th className="p-3 text-left">Employee</th>
                            <th className="p-3 text-left">Project</th>
                            <th className="p-3 text-left">Task</th>
                            <th className="p-3 text-left">Priority</th>
                            <th className="p-3 text-left">File</th>
                            <th className="p-3 text-left">Status</th>
                            <th className="p-3 text-center">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {Tasks.map((t) => (
                            <tr key={t.Task_Id} className="border-t">
                                <td className="p-3">{t.Employee}</td>
                                <td className="p-3">{t.Project}</td>
                                <td className="p-3">{t.Name}</td>
                                <td className="p-3">
                                    <span
                                        className={`font-semibold ${getPriorityClass(
                                            t.Priority
                                        )}`}
                                    >
                                        {t.Priority}
                                    </span>
                                </td>
                                <td className="p-3">
                                    {t.Task_File ? (
                                        <a
                                            href={`${BASE_URL}/task_files/${t.Task_File}`}
                                            target="_blank"
                                            className="text-blue-600 underline"
                                        >
                                            View File
                                        </a>
                                    ) : (
                                        "-"
                                    )}
                                </td>

                                <td className="p-3">
                                    <span className={`px-2 py-1 rounded text-xs font-semibold 
                                        ${getStatusClass(t.Status)}`} >
                                        {t.Status}
                                    </span>
                                </td>


                                <td className="p-3 flex justify-center gap-5">
                                    <button className="text-gray-700 flex items-center gap-1">
                                        <FaEye />
                                    </button>
                                    <button
                                        className="text-blue-600"
                                        onClick={() => handleEdit(t)}
                                    >
                                        <FaEdit />
                                    </button>
                                    <button
                                        className="text-red-600"
                                        onClick={() => handleDelete(t.Task_Id)}
                                    >
                                        <FaTrash />
                                    </button>
                                </td>
                            </tr>
                        ))}

                        {Tasks.length === 0 && (
                            <tr>
                                <td colSpan="4" className="text-center p-4 text-gray-500">
                                    No tasks found
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {/* Modal */}
            {showModal && (
                <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
                    <div className="bg-white p-6 rounded w-96">
                        <h3 className="text-lg font-bold mb-4">
                            {isEdit ? "Edit Task" : "Add Task"}
                        </h3>

                        <form onSubmit={handleSave}>
                            <select
                                value={Employee}
                                onChange={(e) => setEmployee(e.target.value)}
                                className="w-full border p-2 mb-3 rounded"
                                required
                            >
                                <option value="">Select Employee</option>
                                {Employees.map((e) => (
                                    <option key={e.Employee_Id} value={e.Employee_Name}>
                                        {e.Employee_Name}
                                    </option>
                                ))}
                            </select>

                            <select
                                value={Project}
                                onChange={(e) => setProject(e.target.value)}
                                className="w-full border p-2 mb-4 rounded"
                                required
                            >
                                <option value="">Select Project</option>
                                {Projects.map((p) => (
                                    <option key={p.Project_Id} value={p.Project_Name}>
                                        {p.Project_Name}
                                    </option>
                                ))}
                            </select>
                            <input
                                type="text"
                                value={Name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="Task Name"
                                className="w-full border p-2 mb-3 rounded"
                                required
                            />

                            <textarea
                                value={Description}
                                onChange={(e) => setDescription(e.target.value)}
                                placeholder="Description"
                                className="w-full border p-2 mb-3 rounded"
                                required
                            />


                            <select
                                value={Priority}
                                onChange={(e) => setPriority(e.target.value)}
                                className="w-full border p-2 mb-4 rounded"
                                required
                            >
                                <option value="">Select Priority</option>
                                <option value="High">High</option>
                                <option value="Medium">Medium</option>
                                <option value="Low">Low</option>
                            </select>

                            <input
                                type="file"
                                onChange={(e) => setTask_File(e.target.files[0])}
                                className="w-full border p-2 mb-3 rounded"
                            />


                            <div className="flex justify-end gap-3">
                                <button type="button" onClick={resetForm}>
                                    Cancel
                                </button>
                                <button className="bg-slate-900 text-white px-4 py-2 rounded">
                                    {isEdit ? "Update" : "Save"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Tasks;

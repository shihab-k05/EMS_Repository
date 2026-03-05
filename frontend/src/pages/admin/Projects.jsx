import axios from "../../services/axios";
import { useEffect, useState } from "react";
import { FaPlus, FaEdit, FaTrash } from "react-icons/fa";
import { toast } from "react-toastify";

const Projects = () => {
  const token = localStorage.getItem("token");

  const [Projects, setProjects] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [editId, setEditId] = useState(null);

  const [Project_Name, setProject_Name] = useState("");
  const [Project_Description, setProject_Description] = useState("");

  useEffect(() => {
    getProjects();
  }, []);

  const getProjects = () => {
    axios
      .get("/project/getlist", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((response) => {
        setProjects(response.data);
      })
      .catch((error) => {
        console.error("Error fetching projects:", error);
      });
  };

  const handleSave = (e) => {
    e.preventDefault();

    const headers = {
      Authorization: `Bearer ${token}`,
    };

    if (isEdit) {
      axios
        .put(
          `/project/update/${editId}`,
          {
            Project_Name,
            Project_Description,
          },
          { headers }
        )
        .then(() => {
          toast.success("Project updated successfully!");
          resetForm();
          getProjects();
        })
        .catch(() => toast.error("Failed to update project."));
    } else {
      axios
        .post(
          "/project/add",
          {
            Project_Name,
            Project_Description,
          },
          { headers }
        )
        .then(() => {
          toast.success("Project added successfully!");
          resetForm();
          getProjects();
        })
        .catch(() => toast.error("Failed to add project."));
    }
  };

  const handleDelete = (id) => {
    axios
      .delete(`/project/delete/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then(() => {
        toast.success("Project deleted successfully!");
        getProjects();
      })
      .catch(() => toast.error("Failed to delete project."));
  };

  const handleEdit = (project) => {
    setIsEdit(true);
    setEditId(project.Project_Id);
    setProject_Name(project.Project_Name);
    setProject_Description(project.Project_Description);
    setShowModal(true);
  };

  const resetForm = () => {
    setShowModal(false);
    setIsEdit(false);
    setEditId(null);
    setProject_Name("");
    setProject_Description("");
  };

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">Projects</h2>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 bg-slate-900 text-white px-4 py-2 rounded hover:bg-slate-800"
        >
          <FaPlus /> Add Project
        </button>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl shadow overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-100">
            <tr>  
              <th className="text-left p-3">Project Name</th>
              <th className="text-left p-3">Description</th>
              <th className="text-left p-3">Status</th>
              <th className="text-center p-3">Action</th>
            </tr>
          </thead>
          <tbody>
            {Projects.map((p, idx) => (
              <tr key={idx} className="border-t">
                <td className="p-3">{p.Project_Name}</td>
                <td className="p-3">{p.Project_Description}</td>
                <td className="p-3">
                  <span className="px-2 py-1 rounded text-xs font-semibold bg-green-100 text-green-700">
                    Active
                  </span>
                </td>
                <td className="p-3 flex gap-5 justify-center">

                  <button
                    className="text-blue-600 flex items-center gap-1"
                    onClick={() => handleEdit(p)}
                  >
                    <FaEdit />
                  </button>

                  <button
                    className="text-red-600 flex items-center gap-1"
                    onClick={() => handleDelete(p.Project_Id)}
                  >
                    <FaTrash />
                  </button>
                </td>
              </tr>
            ))}

            {Projects.length === 0 && (
              <tr>
                <td colSpan="4" className="text-center p-4 text-gray-500">
                  No projects found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      <div
        className={`fixed inset-0 flex items-center justify-center z-50 bg-slate-700/50 transition-opacity duration-300 ${showModal ? "opacity-100" : "opacity-0 pointer-events-none"
          }`}
      >
        <div
          className={`bg-white rounded-lg w-96 p-6 shadow-xl transform transition-all duration-300 ${showModal
              ? "opacity-100 translate-y-0 scale-100"
              : "opacity-0 -translate-y-6 scale-95"
            }`}
        >
          <h3 className="text-xl font-bold mb-4">
            {isEdit ? "Edit Project" : "Add Project"}
          </h3>

          <form onSubmit={handleSave}>
            <input
              type="text"
              value={Project_Name}
              onChange={(e) => setProject_Name(e.target.value)}
              placeholder="Project Name"
              className="w-full border p-2 mb-3 rounded"
              required
            />

            <input
              type="text"
              value={Project_Description}
              onChange={(e) => setProject_Description(e.target.value)}
              placeholder="Project Description"
              className="w-full border p-2 mb-4 rounded"
              required
            />

            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={resetForm}
                className="px-4 py-2 border rounded"
              >
                Cancel
              </button>

              <button className="px-4 py-2 bg-slate-900 text-white rounded">
                {isEdit ? "Update" : "Save"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Projects;

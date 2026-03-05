import axios from "../../services/axios";
import { useEffect, useState } from "react";
import { FaPlus, FaEdit, FaTrash } from "react-icons/fa";
import { toast } from "react-toastify";

const Departments = () => {
  const token = localStorage.getItem("token");

  const [Departments, setDepartments] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [editId, setEditId] = useState(null);

  const [Department_Name, setDepartment_Name] = useState("");

  useEffect(() => {
    getDepartments();
  }, []);

  const getDepartments = () => {
    axios
      .get("department/getlist", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setDepartments(res.data))
      .catch(() => toast.error("Failed to load departments"));
  };

  const handleSave = (e) => {
    e.preventDefault();

    const headers = {
      Authorization: `Bearer ${token}`,
    };

    if (isEdit) {
      axios
        .put(
          `department/update/${editId}`,
          { Department_Name },
          { headers }
        )
        .then(() => {
          toast.success("Department updated successfully!");
          resetForm();
          getDepartments();
        })
        .catch(() => toast.error("Update failed"));
    } else {
      axios
        .post(
          "department/add",
          { Department_Name },
          { headers }
        )
        .then(() => {
          toast.success("Department added successfully!");
          resetForm();
          getDepartments();
        })
        .catch(() => toast.error("Add failed"));
    }
  };

  const handleEdit = (dep) => {
    setIsEdit(true);
    setEditId(dep.Department_Id);
    setDepartment_Name(dep.Department_Name);
    setShowModal(true);
  };

  const handleDelete = (id) => {
    axios
      .delete(`department/delete/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then(() => {
        toast.success("Department deleted successfully!");
        getDepartments();
      })
      .catch(() => toast.error("Delete failed"));
  };

  const resetForm = () => {
    setShowModal(false);
    setIsEdit(false);
    setEditId(null);
    setDepartment_Name("");
  };

  return (
    <div>
      {/* Header */}
      <div className="flex justify-between mb-6">
        <h2 className="text-2xl font-bold">Departments</h2>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 bg-slate-900 text-white px-4 py-2 rounded hover:bg-slate-800"
        >
          <FaPlus /> Add Department
        </button>
      </div>

      {/* Table */}
      <div className="bg-white shadow rounded">
        <table className="w-full">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3 text-left">Department Name</th>
              <th className="p-3 text-center">Action</th>
            </tr>
          </thead>
          <tbody>
            {Departments.map((d) => (
              <tr key={d.Department_Id} className="border-t">
                <td className="p-3">{d.Department_Name}</td>
                <td className="p-3 flex justify-center gap-3">
                  <button onClick={() => handleEdit(d)} className="text-blue-600">
                    <FaEdit />
                  </button>
                  <button
                    onClick={() => handleDelete(d.Department_Id)}
                    className="text-red-600"
                  >
                    <FaTrash />
                  </button>
                </td>
              </tr>
            ))}

            {Departments.length === 0 && (
              <tr>
                <td colSpan="2" className="text-center p-4 text-gray-500">
                  No departments found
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
              {isEdit ? "Edit Department" : "Add Department"}
            </h3>

            <form onSubmit={handleSave}>
              <input
                type="text"
                value={Department_Name}
                onChange={(e) => setDepartment_Name(e.target.value)}
                placeholder="Department Name"
                className="w-full border p-2 mb-4 rounded"
                required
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

export default Departments;

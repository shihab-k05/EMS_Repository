import axios from "../../services/axios";
import { useEffect, useState } from "react";
import { FaPlus, FaEdit, FaTrash } from "react-icons/fa";
import { toast } from "react-toastify";

const Employees = () => {
  const token = localStorage.getItem("token");

  const BASE_URL = axios.defaults.baseURL;


  const [Employees, setEmployees] = useState([]);
  const [Departments, setDepartments] = useState([]);

  const [showModal, setShowModal] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [editId, setEditId] = useState(null);

  const [Employee_Name, setEmployee_Name] = useState("");
  const [Employee_Email, setEmployee_Email] = useState("");
  const [Employee_Mobile, setEmployee_Mobile] = useState("");
  const [Employee_Department, setEmployee_Department] = useState("");
  const [Employee_Photo, setEmployee_Photo] = useState(null);
  const [Password, setPassword] = useState("");

  const headers = {
    Authorization: `Bearer ${token}`,
  };

  useEffect(() => {
    getEmployees();
    getDepartments();
  }, []);

  const getEmployees = () => {
    axios
      .get("/employee/getlist", { headers })
      .then((res) => setEmployees(res.data))
      .catch(() => toast.error("Failed to load employees"));
  };

  const getDepartments = () => {
    axios
      .get("/department/getlist", { headers })
      .then((res) => setDepartments(res.data))
      .catch(() => toast.error("Failed to load departments"));
  };

  const handleSave = (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("Employee_Name", Employee_Name);
    formData.append("Employee_Email", Employee_Email);
    formData.append("Employee_Mobile", Employee_Mobile);
    formData.append("Employee_Department", Employee_Department);

    if (!isEdit) {
      formData.append("Password", Password);
    }

    if (Employee_Photo) {
      formData.append("file", Employee_Photo);
    }

    const config = {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "multipart/form-data",
      },
    };

    if (isEdit) {
      axios
        .put(`/employee/update/${editId}`, formData, config)
        .then(() => {
          toast.success("Employee updated successfully!");
          resetForm();
          getEmployees();
        })
        .catch(() => toast.error("Failed to update employee"));
    } else {
      axios
        .post("/employee/add", formData, config)
        .then(() => {
          toast.success("Employee added successfully!");
          resetForm();
          getEmployees();
        })
        .catch(() => toast.error("Failed to add employee"));
    }
  };

  const handleDelete = (id) => {
    axios
      .delete(`/employee/delete/${id}`, { headers })
      .then(() => {
        toast.success("Employee deleted successfully!");
        getEmployees();
      })
      .catch(() => toast.error("Failed to delete employee"));
  };

  const handleEdit = (emp) => {
    setIsEdit(true);
    setEditId(emp.Employee_Id);
    setEmployee_Name(emp.Employee_Name);
    setEmployee_Email(emp.Employee_Email);
    setEmployee_Mobile(emp.Employee_Mobile);
    setEmployee_Department(emp.Employee_Department);
    setEmployee_Photo(null);
    setShowModal(true);
  };

  const resetForm = () => {
    setShowModal(false);
    setIsEdit(false);
    setEditId(null);
    setEmployee_Name("");
    setEmployee_Email("");
    setEmployee_Mobile("");
    setEmployee_Department("");
    setEmployee_Photo(null);
    setPassword("");
  };

  return (
    <div>
      <div className="flex justify-between mb-6">
        <h2 className="text-2xl font-bold">Employees</h2>
        <button
          onClick={() => setShowModal(true)}
          className="bg-slate-900 text-white px-4 py-2 rounded flex gap-2"
        >
          <FaPlus /> Add Employee
        </button>
      </div>

      <div className="bg-white rounded shadow">
        <table className="w-full">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3 text-left">Name</th>
              <th className="p-3 text-left">Department</th>
              <th className="p-3 text-left">Email</th>
              <th className="p-3 text-left">Mobile</th>
              <th className="p-3 text-center">Action</th>
            </tr>
          </thead>
          <tbody>
            {Employees.map((e) => (
              <tr key={e.Employee_Id} className="border-t">
                <td className="p-3">
                  <div className="flex items-center gap-3">
                    <img
                      src={
                        e.Employee_Photo
                          ? `${BASE_URL}/emp_photos/${e.Employee_Photo}`
                          : "https://ui-avatars.com/api/?name=User&background=0D8ABC&color=fff"
                      }
                      alt="Employee"
                      className="w-10 h-10 rounded-full object-cover border"
                    />

                    <span className="font-medium text-gray-800">
                      {e.Employee_Name}
                    </span>
                  </div>
                </td>

                <td className="p-3">{e.Employee_Department}</td>
                <td className="p-3">{e.Employee_Email}</td>
                <td className="p-3">{e.Employee_Mobile}</td>
                <td className="p-3 flex justify-center gap-3">
                  <button
                    className="text-blue-600"
                    onClick={() => handleEdit(e)}
                  >
                    <FaEdit />
                  </button>
                  <button
                    className="text-red-600"
                    onClick={() => handleDelete(e.Employee_Id)}
                  >
                    <FaTrash />
                  </button>
                </td>
              </tr>
            ))}
            {Employees.length === 0 && (
              <tr>
                <td colSpan="5" className="text-center p-4 text-gray-500">
                  No employees found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/40 flex justify-center items-center">
          <div className="bg-white p-6 rounded w-96">
            <h3 className="text-lg font-bold mb-4">
              {isEdit ? "Edit Employee" : "Add Employee"}
            </h3>

            <form onSubmit={handleSave}>
              <input
                type="text"
                placeholder="Name"
                value={Employee_Name}
                onChange={(e) => setEmployee_Name(e.target.value)}
                className="w-full border p-2 mb-3"
                required
              />

              <input
                type="email"
                placeholder="Email"
                value={Employee_Email}
                onChange={(e) => setEmployee_Email(e.target.value)}
                className="w-full border p-2 mb-3"
                required
              />

              <input
                type="text"
                placeholder="Mobile"
                value={Employee_Mobile}
                onChange={(e) => setEmployee_Mobile(e.target.value)}
                className="w-full border p-2 mb-3"
                required
              />

              {!isEdit && (
                <input
                  type="password"
                  placeholder="Temporary Password"
                  value={Password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full border p-2 mb-3"
                  required
                />
              )}

              <select
                value={Employee_Department}
                onChange={(e) => setEmployee_Department(e.target.value)}
                className="w-full border p-2 mb-3"
                required
              >
                <option value="">Select Department</option>
                {Departments.map((d) => (
                  <option key={d.Department_Id} value={d.Department_Name}>
                    {d.Department_Name}
                  </option>
                ))}
              </select>

              <div className="mb-4">

                <label className="flex items-center justify-center gap-2 px-4 py-3 border-2 rounded-lg cursor-pointer hover:bg-gray-50 transition">
                  <span className="text-gray-600 text-sm">
                    {Employee_Photo ? Employee_Photo.name : "Click to upload photo"}
                  </span>

                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => setEmployee_Photo(e.target.files[0])}
                  />
                </label>
              </div>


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

export default Employees;

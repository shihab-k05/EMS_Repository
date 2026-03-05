import { Routes, Route } from "react-router-dom";

import Login from "./pages/auth/Login";

// Admin pages
import Dashboard from "./pages/admin/Dashboard";
import Employees from "./pages/admin/Employees";
import Departments from "./pages/admin/Departments";
import Projects from "./pages/admin/Projects";
import Tasks from "./pages/admin/Tasks";
import Attendance from "./pages/admin/Attendance";

// Employee pages
import EmployeeDashboard from "./pages/employee/EmployeeDashboard";
import MyTasks from "./pages/employee/MyTasks";
import Profile from "./pages/employee/Profile";


// Layouts
import Layout from "./layout/Layout"; // 👈 YOUR OLD LAYOUT
import EmployeeLayout from "./layout/EmployeeLayout";

// Routes
import PrivateRoute from "./routes/PrivateRoute";

function App() {
  return (
    <Routes>
      {/* Public */}
      <Route path="/" element={<Login />} />

      {/* Protected */}
      <Route element={<PrivateRoute />}>
        {/* ADMIN PORTAL (OLD LAYOUT) */}
        <Route element={<Layout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/dashboard/employees" element={<Employees />} />
          <Route path="/dashboard/departments" element={<Departments />} />
          <Route path="/dashboard/projects" element={<Projects />} />
          <Route path="/dashboard/tasks" element={<Tasks />} />
          <Route path="/dashboard/attendance" element={<Attendance />} />
        </Route>

        {/* EMPLOYEE PORTAL (MOBILE UI) */}
        <Route path="/employee" element={<EmployeeLayout />}>
          <Route index element={<EmployeeDashboard />} />
          <Route path="my-tasks" element={<MyTasks />} />
          <Route path="profile" element={<Profile />} />
        </Route>
      </Route>
    </Routes>
  );
}

export default App;

import { Outlet } from "react-router-dom";
import EmployeeHeader from "../components/EmployeeHeader";
import EmployeeFooter from "../components/EmployeeFooter";

const EmployeeLayout = () => {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      {/* Top App Bar */}
      <EmployeeHeader />

      {/* Page Content */}
      <main className="flex-1 p-4 max-w-md mx-auto w-full">
        <Outlet />
      </main>

      {/* Bottom Navigation (Mobile Style) */}
      <EmployeeFooter />
    </div>
  );
};

export default EmployeeLayout;

import { useState } from "react";
import { Outlet } from "react-router-dom";
import Header from "../components/Header";
import Sidebar from "../components/Sidebar";

const Layout = () => {
  const [isOpen, setIsOpen] = useState(true);

  const toggleSidebar = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Header toggleSidebar={toggleSidebar} />

      <div className="flex">
        <Sidebar isOpen={isOpen} />

        <div
          className={`flex-1 mt-16 p-6 transition-all duration-300
          ${isOpen ? "ml-64" : "ml-0"}`}
        >
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default Layout;

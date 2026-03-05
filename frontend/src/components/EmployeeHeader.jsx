const EmployeeHeader = () => {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div className="bg-slate-900 text-white p-4 text-center font-semibold">
      Welcome, {user?.name}
    </div>
  );
};

export default EmployeeHeader;

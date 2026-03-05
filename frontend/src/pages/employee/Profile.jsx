import { FaUser, FaEnvelope, FaBuilding, FaSignOutAlt } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { confirmAlert } from "react-confirm-alert";
import { toast } from "react-toastify";

const Profile = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const logout = () => {
    confirmAlert({
      title: "Logout",
      message: "Do you want to logout?",
      buttons: [
        {
          label: "Yes",
          onClick: () => {
            localStorage.clear();
            toast.success("Logged out");
            navigate("/");
          },
        },
        { label: "No" },
      ],
    });
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow p-6 text-center">
        <div className="w-20 h-20 mx-auto bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-3xl">
          <FaUser />
        </div>

        <h2 className="text-lg font-bold mt-3">{user?.name}</h2>
        <p className="text-sm text-gray-500">{user?.role}</p>
      </div>

      <InfoRow icon={<FaEnvelope />} label="Email" value={user?.email} />
      <InfoRow icon={<FaBuilding />} label="Department" value={user?.department} />

      <button
        onClick={logout}
        className="w-full bg-red-600 text-white py-3 rounded-xl flex items-center justify-center gap-2"
      >
        <FaSignOutAlt /> Logout
      </button>
    </div>
  );
};

const InfoRow = ({ icon, label, value }) => (
  <div className="bg-white rounded-xl shadow p-4 flex items-center gap-3">
    <div className="text-blue-600">{icon}</div>
    <div>
      <p className="text-xs text-gray-500">{label}</p>
      <p className="font-medium">{value || "-"}</p>
    </div>
  </div>
);

export default Profile;

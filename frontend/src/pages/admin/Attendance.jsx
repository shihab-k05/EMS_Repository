import { useEffect, useState } from "react";
import axios from "../../services/axios";

const Attendance = () => {
  const [data, setData] = useState([]);
  const token = localStorage.getItem("token");

  useEffect(() => {
    axios
      .get("/attendance/list", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((res) => setData(res.data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <table className="w-full bg-white rounded shadow">
      <thead className="bg-gray-100">
        <tr>
          <th className="p-3">Employee</th>
          <th className="p-3">Date</th>
          <th className="p-3">Check In</th>
          <th className="p-3">Check Out</th>
        </tr>
      </thead>
      <tbody>
        {data.map((a, i) => (
          <tr key={i} className="border-t">
            <td className="p-3">{a.User_Name}</td>
            <td className="p-3">{a.Attendance_Date}</td>
            <td className="p-3">{a.Check_In || "-"}</td>
            <td className="p-3">{a.Check_Out || "-"}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default Attendance;

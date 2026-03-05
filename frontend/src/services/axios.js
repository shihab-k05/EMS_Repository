import axios from "axios";

const axiosInstance = axios.create({
  // baseURL: "http://localhost:3000",
  baseURL: "http://10.27.227.156:3000",
});

export default axiosInstance;

const express = require('express');
const cors = require('cors');
const authRoutes = require('./routes/authRoutes');
const employeeRoutes = require('./routes/employeeRoutes');
const projectRoutes = require('./routes/projectRoutes');
const departmentRoutes = require('./routes/departmentRoutes');
const taskRoutes = require("./routes/taskRoutes");
const attendanceRoutes = require("./routes/attendanceRoutes");



const app = express();

app.use(cors());
app.use(express.json());

// use routes

app.use("/emp_photos", express.static("emp_photos"));

app.use("/task_files", express.static("task_files"));


app.use('/auth', authRoutes);

app.use('/employee', employeeRoutes);

app.use('/project', projectRoutes);

app.use('/department', departmentRoutes);

app.use("/task", taskRoutes);

app.use("/attendance", attendanceRoutes);


app.listen(3000, () => {
  console.log('Server is running on port 3000');
});
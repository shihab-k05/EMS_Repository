const db = require("../config/db");

// GET all tasks
exports.getAllTasks = (req, res) => {
  const sql = "SELECT * FROM tasks";
  db.query(sql, (err, results) => {
    if (err) {
      console.log("DB ERROR:", err);
      return res.status(500).json({ message: "Database error" });
    }
    res.status(200).json(results);
  });
};

// ADD task
exports.addTask = (req, res) => {
  const file = req.file ? req.file.filename : null;

  const { Name, Description, Employee, Project, Priority } = req.body;

  const sql = `
    INSERT INTO tasks
    (Name, Description, Employee, Project, Priority, Task_File)
    VALUES (?, ?, ?, ?, ?, ?)
  `;

  db.query(
    sql,
    [Name, Description, Employee, Project, Priority, file],
    (err) => {
      if (err) {
        console.log(err);
        return res.status(500).json({ message: "Failed to add task" });
      }
      res.json({ message: "Task added successfully" });
    }
  );
};


// UPDATE task
exports.updateTask = (req, res) => {
  const { id } = req.params;
  const { Name, Description, Employee, Project, Priority } = req.body;

  const sql = `
    UPDATE tasks
    SET Name=?, Description=?, Employee=?, Project=?, Priority=?
    WHERE Task_Id=?
  `;

  db.query(sql, [Name, Description, Employee, Project, Priority, id], (err) => {
    if (err) {
      console.log("DB ERROR:", err);
      return res.status(500).json({ message: "Database error" });
    }
    res.json({ message: "Task updated successfully" });
  });
};

// DELETE task
exports.deleteTask = (req, res) => {
  const { id } = req.params;

  const sql = "DELETE FROM tasks WHERE Task_Id=?";
  db.query(sql, [id], (err) => {
    if (err) {
      console.log("DB ERROR:", err);
      return res.status(500).json({ message: "Database error" });
    }
    res.json({ message: "Task deleted successfully" });
  });
};


// GET tasks for logged-in employee
exports.getMyTasks = (req, res) => {
  const userId = req.user.id;

  const sql = `
    SELECT t.*
    FROM tasks t
    JOIN employees e ON t.Employee = e.Employee_Name
    WHERE e.User_Id = ?
  `;

  db.query(sql, [userId], (err, results) => {
    if (err) {
      console.log("DB ERROR:", err);
      return res.status(500).json({ message: "Database error" });
    }
    res.json(results);
  });
};

// UPDATE task status
exports.updateTaskStatus = (req, res) => {
  const { id } = req.params;
  const { Status } = req.body;

  const sql = `
    UPDATE tasks
    SET Status = ?
    WHERE Task_Id = ?
  `;

  db.query(sql, [Status, id], (err) => {
    if (err) {
      console.log("DB ERROR:", err);
      return res.status(500).json({ message: "Database error" });
    }
    res.json({ message: "Task status updated" });
  });
};


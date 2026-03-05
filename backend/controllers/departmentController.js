const db = require("../config/db");

// GET all departments
exports.getAllDepartments = (req, res) => {
  const sql = "SELECT * FROM departments";
  db.query(sql, (err, results) => {
    if (err) {
      console.log("DB ERROR:", err);
      return res.status(500).json({ message: "Database error" });
    }
    res.status(200).json(results);
  });
};

// ADD department
exports.addDepartment = (req, res) => {
  const { Department_Name } = req.body;

  const sql = "INSERT INTO departments (Department_Name) VALUES (?)";
  db.query(sql, [Department_Name], (err, result) => {
    if (err) {
      console.log("DB ERROR:", err);
      return res.status(500).json({ message: "Database error" });
    }
    res.status(200).json({
      message: "Department added successfully",
      departmentId: result.insertId,
    });
  });
};

// UPDATE department
exports.updateDepartment = (req, res) => {
  const { id } = req.params;
  const { Department_Name } = req.body;

  const sql = `
    UPDATE departments 
    SET Department_Name=? 
    WHERE Department_Id=?`;

  db.query(sql, [Department_Name, id], (err) => {
    if (err) {
      console.log("DB ERROR:", err);
      return res.status(500).json({ message: "Database error" });
    }
    res.json({ message: "Department updated successfully" });
  });
};

// DELETE department
exports.deleteDepartment = (req, res) => {
  const { id } = req.params;

  const sql = "DELETE FROM departments WHERE Department_Id=?";
  db.query(sql, [id], (err) => {
    if (err) {
      console.log("DB ERROR:", err);
      return res.status(500).json({ message: "Database error" });
    }
    res.json({ message: "Department deleted successfully" });
  });
};

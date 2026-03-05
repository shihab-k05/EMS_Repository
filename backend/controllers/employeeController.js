const db = require("../config/db");

exports.getAllEmployees = (req, res) => {
  db.query("SELECT * FROM employees", (err, results) => {
    if (err) return res.status(500).json({ message: "DB error" });
    res.json(results);
  });
};

exports.addEmployee = (req, res) => {
  const photo = req.file ? req.file.filename : null;

  const {
    Employee_Name,
    Employee_Email,
    Employee_Mobile,
    Employee_Department,
    Password,
  } = req.body;

  const userSql = `
    INSERT INTO users (User_Name, User_Email, User_Password, User_Role, User_Status)
    VALUES (?, ?, ?, 'Employee', 'Active')
  `;

  db.query(
    userSql,
    [Employee_Name, Employee_Email, Password],
    (err, userResult) => {
      if (err) return res.status(500).json({ message: "User creation failed" });

      const userId = userResult.insertId;

      const empSql = `
        INSERT INTO employees
        (Employee_Name, Employee_Email, Employee_Mobile, Employee_Department, Employee_Photo, User_Id)
        VALUES (?, ?, ?, ?, ?, ?)
      `;

      db.query(
        empSql,
        [
          Employee_Name,
          Employee_Email,
          Employee_Mobile,
          Employee_Department,
          photo,
          userId,
        ],
        (err) => {
          if (err) {
            db.query("DELETE FROM users WHERE User_Id=?", [userId]);
            return res.status(500).json({ message: "Employee creation failed" });
          }

          res.json({ message: "Employee added successfully" });
        }
      );
    }
  );
};

exports.updateEmployee = (req, res) => {
  const { id } = req.params;

  const {
    Employee_Name,
    Employee_Email,
    Employee_Mobile,
    Employee_Department,
  } = req.body || {}; // 👈 safety

  const photo = req.file ? req.file.filename : null;

  const sql = `
    UPDATE employees
    SET Employee_Name=?,
        Employee_Email=?,
        Employee_Mobile=?,
        Employee_Department=?,
        Employee_Photo=?
    WHERE Employee_Id=?
  `;

  db.query(
    sql,
    [
      Employee_Name,
      Employee_Email,
      Employee_Mobile,
      Employee_Department,
      photo,
      id,
    ],
    (err) => {
      if (err) return res.status(500).json({ message: "Update failed" });
      res.json({ message: "Employee updated successfully" });
    }
  );
};


exports.deleteEmployee = (req, res) => {
  db.query(
    "DELETE FROM employees WHERE Employee_Id=?",
    [req.params.id],
    (err) => {
      if (err) return res.status(500).json({ message: "Delete failed" });
      res.json({ message: "Deleted" });
    }
  );
};

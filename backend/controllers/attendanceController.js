const db = require("../config/db");

// Employee check-in
exports.checkIn = (req, res) => {
    const userId = req.user.id;
    const today = new Date().toISOString().split("T")[0];

    // Prevent double check-in 
    const checkSql = `
    SELECT * FROM attendance
    WHERE User_Id = ? AND Attendance_Date = ?
  `;

    db.query(checkSql, [userId, today], (err, rows) => {
        if (rows.length > 0) {
            return res.status(400).json({ message: "Already checked in today" });
        }

        const insertSql = `
      INSERT INTO attendance (User_Id, Check_In, Attendance_Date)
      VALUES (?, NOW(), ?)
    `;

        db.query(insertSql, [userId, today], (err) => {
            if (err) return res.status(500).json({ message: "Check-in failed" });
            res.json({ message: "Checked in successfully" });
        });
    });
};

// Employee check-out
exports.checkOut = (req, res) => {
    const userId = req.user.id;
    const today = new Date().toISOString().split("T")[0];

    const sql = `
    UPDATE attendance
    SET Check_Out = NOW()
    WHERE User_Id = ? AND Attendance_Date = ?
  `;

    db.query(sql, [userId, today], (err, result) => {
        if (result.affectedRows === 0) {
            return res.status(400).json({ message: "Check-in required first" });
        }
        res.json({ message: "Checked out successfully" });
    });
};

// Admin view attendance
exports.getAttendance = (req, res) => {
    const sql = `
    SELECT u.User_Name, a.Check_In, a.Check_Out, a.Attendance_Date
    FROM attendance a
    JOIN users u ON u.User_Id = a.User_Id
    ORDER BY a.Attendance_Date DESC
  `;

    db.query(sql, (err, rows) => {
        if (err) return res.status(500).json({ message: "Failed to load attendance" });
        res.json(rows);
    });
};

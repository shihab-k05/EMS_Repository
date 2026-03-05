const db = require('../config/db');

exports.getAllProjects = (req, res) => {
    const sql = `SELECT * FROM projects`;
    db.query(sql, (err, results) => {
        if (err) {
            console.log("DB ERROR:", err);
            return res.status(500).json({ message: "Database error" });
        }
        return res.status(200).json(results);
    });
}

exports.addProject = (req, res) => {
    const { Project_Name, Project_Description } = req.body;
    const sql = `INSERT INTO projects (Project_Name, Project_Description) VALUES (?, ?)`;
    db.query(sql, [Project_Name, Project_Description], (err, result) => {
        if (err) {
            console.log("DB ERROR:", err);
            return res.status(500).json({ message: "Database error" });
        }
        return res.status(200).json({ message: "Employee added successfully", projectId: result.insertId });
    });
}

exports.deleteProject = (req, res) => {
    const { id } = req.params;
    const sql = `DELETE FROM projects WHERE Project_Id = ?`;
    db.query(sql, [id], (err, result) => {
        if (err) {
            console.log("DB ERROR:", err);
            return res.status(500).json({ message: "Database error" });
        }
        return res.status(200).json({ message: "Employee deleted successfully" });
    });
}


exports.updateProject = (req, res) => {
    const { id } = req.params;
    const { Project_Name, Project_Description } = req.body;
    const sql = `
    UPDATE projects 
    SET Project_Name=?, Project_Description=?
    WHERE Project_Id=?`;
    db.query(sql, [Project_Name, Project_Description, id], (err) => {
        if (err) return res.status(500).json({ message: "DB error" });
        res.json({ message: "Updated" });
    });
};

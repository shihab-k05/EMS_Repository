const db = require("../config/db");
const jwt = require("jsonwebtoken");

const JWT_SECRET = "mysecretkey"; // simple for learning

exports.loginUser = (req, res) => {
  const { email, password } = req.body;

  const sql = `
    SELECT * FROM users
    WHERE User_Email = ?
    AND User_Password = ?
    AND User_Status = 'Active'
  `;

  db.query(sql, [email, password], (err, result) => {
    if (err) {
      console.log("DB ERROR:", err);
      return res.status(500).json({ message: "Database error" });
    }

    if (result.length === 0) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const user = result[0];

    // 🔐 Create JWT
    const token = jwt.sign(
      {
        id: user.User_Id,
        role: user.User_Role,
      },
      JWT_SECRET,
      { expiresIn: "1h" }
    );

    return res.json({
      message: "Login successful",
      token,
      user: {
        id: user.User_Id,
        name: user.User_Name,
        email: user.User_Email,
        role: user.User_Role,
      },
    });
  });
};

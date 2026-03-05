const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");

const {
  getAllDepartments,
  addDepartment,
  updateDepartment,
  deleteDepartment,
} = require("../controllers/departmentController");

// 🔒 Protected routes
router.get("/getlist", authMiddleware, getAllDepartments);
router.post("/add", authMiddleware, addDepartment);
router.put("/update/:id", authMiddleware, updateDepartment);
router.delete("/delete/:id", authMiddleware, deleteDepartment);

module.exports = router;

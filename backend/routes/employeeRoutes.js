const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");
const { upload } = require("../middleware/upload");

const {
    getAllEmployees,
    addEmployee,
    updateEmployee,
    deleteEmployee,
} = require("../controllers/employeeController");

router.get("/getlist", authMiddleware, getAllEmployees);
router.post("/add", authMiddleware, upload.single("file"), addEmployee);
router.put("/update/:id", authMiddleware, upload.single("file"), updateEmployee);
router.delete("/delete/:id", authMiddleware, deleteEmployee);

module.exports = router;

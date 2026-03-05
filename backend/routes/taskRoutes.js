const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");

const {
  getAllTasks,
  addTask,
  updateTask,
  deleteTask,
} = require("../controllers/taskController");

const {
  getMyTasks,
  updateTaskStatus,
} = require("../controllers/taskController");

const { uploadTaskFile } = require("../middleware/taskUpload");



router.get("/getlist", authMiddleware, getAllTasks);
router.post(
  "/add",
  authMiddleware,
  uploadTaskFile.single("file"),
  addTask
);
router.put("/update/:id", authMiddleware, updateTask);
router.delete("/delete/:id", authMiddleware, deleteTask);


router.get("/my", authMiddleware, getMyTasks);
router.put("/status/:id", authMiddleware, updateTaskStatus);


module.exports = router;

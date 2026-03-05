const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');

const {
    getAllProjects,
    addProject,
    deleteProject,
    updateProject
} = require('../controllers/projectContrller');

// 🔒 Protect all routes
router.get('/getlist', authMiddleware, getAllProjects);
router.post('/add', authMiddleware, addProject);
router.put('/update/:id', authMiddleware, updateProject);
router.delete('/delete/:id', authMiddleware, deleteProject);

module.exports = router;

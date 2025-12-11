const express = require('express');
const router = express.Router();
const projectController = require('../controllers/projectController');

// GET /api/projects - Lấy danh sách
// POST /api/projects - Tạo mới
router.route('/')
    .get(projectController.getAllProjects)
    .post(projectController.createProject);

// GET /api/projects/:id - Lấy chi tiết
// PUT /api/projects/:id - Cập nhật
// DELETE /api/projects/:id - Xóa
router.route('/:id')
    .get(projectController.getProjectById)
    .put(projectController.updateProject)
    .delete(projectController.deleteProject);

module.exports = router;
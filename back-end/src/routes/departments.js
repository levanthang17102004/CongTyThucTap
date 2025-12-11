const express = require('express');
const router = express.Router();
const {
  getAllDepartments,
  getDepartmentById,
  getDepartmentByCode,
  createDepartment,
  updateDepartment,
  deleteDepartment
} = require('../controllers/departmentController');

// Routes
router.get('/', getAllDepartments);
router.get('/code/:code', getDepartmentByCode); // Tìm theo code: /api/departments/code/IT
router.get('/:id', getDepartmentById); // Tìm theo ID hoặc code: /api/departments/IT hoặc /api/departments/507f1f77bcf86cd799439011
router.post('/', createDepartment);
router.put('/:id', updateDepartment); // Update theo ID hoặc code
router.delete('/:id', deleteDepartment); // Delete theo ID hoặc code

module.exports = router;


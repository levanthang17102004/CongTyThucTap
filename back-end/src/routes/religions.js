const express = require('express');
const router = express.Router();
const religionController = require('../controllers/religionController');

console.log("--> Đã nạp Route religions");

// GET /api/religions
router.get('/', religionController.getAllReligions);

// GET /api/religions/:id
router.get('/:id', religionController.getReligionById);

// POST /api/religions
router.post('/', religionController.createReligion);

// PUT /api/religions/:id
router.put('/:id', religionController.updateReligion);

// DELETE /api/religions/:id
router.delete('/:id', religionController.deleteReligion);

module.exports = router;
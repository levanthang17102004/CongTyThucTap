const express = require('express');
const router = express.Router();
const ethnicsController = require('../controllers/ethnicsController');

console.log("--> Đã nạp Route Ethnics");

// GET /api/ethnics
router.get('/', ethnicsController.getAllEthnics);

// GET /api/ethnics/:id
router.get('/:id', ethnicsController.getEthnicById);

// POST /api/ethnics
router.post('/', ethnicsController.createEthnic);

// PUT /api/ethnics/:id
router.put('/:id', ethnicsController.updateEthnic);

// DELETE /api/ethnics/:id
router.delete('/:id', ethnicsController.deleteEthnic);

module.exports = router;
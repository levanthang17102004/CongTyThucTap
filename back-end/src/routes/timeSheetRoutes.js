const express = require('express');
const router = express.Router();
const timeSheetController = require('../controllers/timeSheetController');

// Định nghĩa các route
router.route('/')
    .get(timeSheetController.getAllTimeSheets)
    .post(timeSheetController.createTimeSheet);

router.route('/:id')
    .get(timeSheetController.getTimeSheetById)
    .put(timeSheetController.updateTimeSheet)
    .delete(timeSheetController.deleteTimeSheet);

module.exports = router;
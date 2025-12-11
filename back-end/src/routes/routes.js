const express = require('express');
const router = express.Router();

// --- 1. IMPORT CÁC MODULE ROUTE ---
const countriesRoutes = require('./countries');
const departmentsRoutes = require('./departments');
const staffRoutes = require('./staff');
const ethnicsRoutes = require('./ethnics');
const religionsRoutes = require('./religions');
const familyRelationshipsRoutes = require('./familyRelationships');

// Import thêm 2 file bạn mới tạo (Lưu ý: kiểm tra đúng tên file của bạn)
// Giả sử tên file của bạn là timeSheet.js và project.js trong cùng thư mục
const timeSheetRoutes = require('./timeSheetRoutes');
const projectRoutes = require('./projectRoutes');

// --- 2. DEFINE ROOT ROUTES ---
router.get('/', (req, res) => {
  res.json({ message: 'Welcome to the CRUD API!' });
});

router.get('/health', (req, res) => {
  res.json({
    status: 'OK',
    message: 'Server is running',
    database: require('mongoose').connection.readyState === 1 ? 'Connected' : 'Disconnected'
  });
});

// --- 3. SỬ DỤNG (MOUNT) CÁC ROUTE ---
router.use('/countries', countriesRoutes);
router.use('/departments', departmentsRoutes);
router.use('/staff', staffRoutes);
router.use('/ethnics', ethnicsRoutes);
router.use('/religions', religionsRoutes);
router.use('/familyRelationships', familyRelationshipsRoutes);

// Đăng ký đường dẫn cho Project và TimeSheet
// Khi gọi /api/projects -> nó sẽ vào projectRoutes
router.use('/projects', projectRoutes);

// Khi gọi /api/timesheets -> nó sẽ vào timeSheetRoutes
router.use('/timesheets', timeSheetRoutes);

module.exports = router;
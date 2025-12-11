const TimeSheet = require('../models/TimeSheet');
const Project = require('../models/Project');

// Hàm hỗ trợ kiểm tra mảng con (A có nằm trong B không?)
const isSubset = (subset, superset) => {
    // Chuyển tất cả về string để so sánh ObjectId
    const supersetStrings = superset.map(id => id.toString());
    return subset.every(id => supersetStrings.includes(id.toString()));
};

// 1. Tạo TimeSheet mới
exports.createTimeSheet = async (req, res) => {
    try {
        const {
            project,
            timeSheetStaff,
            workingDate,
            startTime,
            endTime,
            priority,
            description,
            details
        } = req.body;

        // --- BƯỚC 1: Validate Dự án ---
        const projectDoc = await Project.findById(project);
        if (!projectDoc) {
            return res.status(404).json({ message: 'Dự án không tồn tại' });
        }

        // --- BƯỚC 2: Validate timeSheetStaff ---
        // Kiểm tra xem các staff trong TimeSheet CÓ THUỘC Project không?
        if (timeSheetStaff && timeSheetStaff.length > 0) {
            const isValidStaff = isSubset(timeSheetStaff, projectDoc.projectStaff);
            if (!isValidStaff) {
                return res.status(400).json({
                    message: 'Có nhân viên trong TimeSheet không thuộc Dự án này'
                });
            }
        }

        // --- BƯỚC 3: Validate Details ---
        // Kiểm tra xem nhân viên trong Details CÓ THUỘC timeSheetStaff không?
        if (details && details.length > 0) {
            const detailEmployeeIds = details.map(d => d.employee);
            // Lưu ý: timeSheetStaff ở đây là mảng ID gửi từ client
            const isValidDetailEmployee = isSubset(detailEmployeeIds, timeSheetStaff);

            if (!isValidDetailEmployee) {
                return res.status(400).json({
                    message: 'Nhân viên thực hiện chi tiết công việc phải nằm trong danh sách TimeSheet Staff đã chọn'
                });
            }
        }

        const newTimeSheet = await TimeSheet.create({
            project,
            timeSheetStaff,
            workingDate,
            startTime,
            endTime,
            priority,
            description,
            details
        });

        res.status(201).json(newTimeSheet);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// 2. Lấy tất cả TimeSheet (Có populate thông tin)
exports.getAllTimeSheets = async (req, res) => {
    try {
        const timeSheets = await TimeSheet.find()
            .populate('project', 'name code') // Lấy tên và mã dự án
            .populate('timeSheetStaff', 'displayName email') // Lấy tên nv tham gia
            .populate('details.employee', 'displayName') // Lấy tên nv trong chi tiết
            .sort({ workingDate: -1 });

        res.status(200).json(timeSheets);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// 3. Lấy chi tiết 1 TimeSheet
exports.getTimeSheetById = async (req, res) => {
    try {
        const timeSheet = await TimeSheet.findById(req.params.id)
            .populate('project')
            .populate('timeSheetStaff')
            .populate('details.employee');

        if (!timeSheet) {
            return res.status(404).json({ message: 'Không tìm thấy TimeSheet' });
        }
        res.status(200).json(timeSheet);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// 4. Cập nhật TimeSheet
exports.updateTimeSheet = async (req, res) => {
    try {
        // Logic validate tương tự Create (nên tách hàm validate ra nếu muốn code gọn hơn)
        // Ở đây tôi viết gọn lại:
        const { project, timeSheetStaff, details } = req.body;

        // Nếu có thay đổi project hoặc staff, cần kiểm tra lại logic ràng buộc
        if (project) {
            const projectDoc = await Project.findById(project);
            if (!projectDoc) return res.status(404).json({ message: 'Dự án không tồn tại' });

            if (timeSheetStaff && !isSubset(timeSheetStaff, projectDoc.projectStaff)) {
                return res.status(400).json({ message: 'Nhân viên không thuộc dự án' });
            }
        }

        if (details && timeSheetStaff) {
            const detailEmployeeIds = details.map(d => d.employee);
            if (!isSubset(detailEmployeeIds, timeSheetStaff)) {
                return res.status(400).json({ message: 'Nhân viên chi tiết không thuộc TimeSheet Staff' });
            }
        }

        const updatedTimeSheet = await TimeSheet.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        )
            .populate('project', 'name')
            .populate('timeSheetStaff', 'displayName')
            .populate('details.employee', 'displayName');

        if (!updatedTimeSheet) {
            return res.status(404).json({ message: 'Không tìm thấy TimeSheet' });
        }

        res.status(200).json(updatedTimeSheet);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// 5. Xóa TimeSheet
exports.deleteTimeSheet = async (req, res) => {
    try {
        const timeSheet = await TimeSheet.findByIdAndDelete(req.params.id);
        if (!timeSheet) {
            return res.status(404).json({ message: 'Không tìm thấy TimeSheet' });
        }
        res.status(200).json({ message: 'Đã xóa TimeSheet thành công' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Tên dự án là bắt buộc'],
        trim: true
    },
    code: {
        type: String,
        required: [true, 'Mã dự án là bắt buộc'],
        trim: true,
        unique: true, // Mã dự án không được trùng
        uppercase: true // Tự động chuyển thành chữ in hoa (VD: PROJ-001)
    },
    description: {
        type: String,
        trim: true,
        default: ''
    },
    // Mảng chứa các ID của nhân viên tham gia dự án
    projectStaff: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Staff' // Tham chiếu sang Model Staff bạn đã cung cấp
    }]
}, {
    timestamps: true // Tự động tạo createdAt, updatedAt
});

// Index để tìm kiếm nhanh theo mã và tên dự án
projectSchema.index({ code: 1 });
projectSchema.index({ name: 'text' });

module.exports = mongoose.model('Project', projectSchema);
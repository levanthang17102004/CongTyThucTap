const mongoose = require('mongoose');

// Schema con: Chi tiết công việc (TimeSheetDetail)
const timeSheetDetailSchema = new mongoose.Schema({
    workingItemTitle: {
        type: String,
        required: [true, 'Tiêu đề công việc là bắt buộc'],
        trim: true
    },
    employee: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Staff',
        required: [true, 'Phải chọn nhân viên thực hiện chi tiết này']
    }
}, { _id: false }); // Không cần tạo _id riêng cho sub-document này nếu không cần thiết

// Schema chính: TimeSheet
const timeSheetSchema = new mongoose.Schema({
    project: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Project',
        required: [true, 'Dự án là bắt buộc']
    },
    // Danh sách nhân viên tham gia vào TimeSheet này (Lọc từ Project)
    timeSheetStaff: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Staff'
    }],
    workingDate: {
        type: Date,
        required: [true, 'Ngày làm việc là bắt buộc']
    },
    startTime: {
        type: Date, // Lưu cả ngày giờ, nhưng Frontend chỉ hiển thị giờ
        required: [true, 'Giờ bắt đầu là bắt buộc']
    },
    endTime: {
        type: Date,
        required: [true, 'Giờ kết thúc là bắt buộc']
    },
    priority: {
        type: Number,
        enum: [1, 2, 3, 4], // 1: Thấp, 2: Trung bình, 3: Cao, 4: Cấp bách
        default: 2
    },
    description: {
        type: String,
        trim: true,
        default: ''
    },
    // Mảng các công việc chi tiết
    details: [timeSheetDetailSchema]
}, {
    timestamps: true
});

// Index tìm kiếm
timeSheetSchema.index({ project: 1 });
timeSheetSchema.index({ workingDate: -1 });

module.exports = mongoose.model('TimeSheet', timeSheetSchema);
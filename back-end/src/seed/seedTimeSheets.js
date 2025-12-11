const mongoose = require('mongoose');
require('dotenv').config();
const connectDB = require('../config/database');
const TimeSheet = require('../models/TimeSheet');
const Project = require('../models/Project');
const Staff = require('../models/Staff');

const seedTimeSheets = async () => {
    try {
        await connectDB();
        console.log('✅ Connected to MongoDB (TimeSheet Seed)');

        // 1. Xóa dữ liệu TimeSheet cũ
        await TimeSheet.deleteMany({});
        console.log('🗑️  Cleared existing TimeSheet data');

        // 2. Lấy danh sách Project (để lấy ID dự án và danh sách nhân viên của nó)
        const projects = await Project.find();

        if (projects.length === 0) {
            console.error('❌ No projects found! Please run seedProjects first.');
            process.exit(1);
        }

        const timeSheetData = [];

        // 3. Tạo dữ liệu mẫu dựa trên Project có sẵn
        // Duyệt qua từng dự án để tạo chấm công
        for (const project of projects) {
            // Bỏ qua nếu dự án không có nhân viên nào
            if (!project.projectStaff || project.projectStaff.length === 0) {
                console.log(`⚠️  Skipping project ${project.code} (No staff assigned)`);
                continue;
            }

            // --- Kịch bản 1: Chấm công cho toàn bộ team trong dự án ---
            // Chọn tất cả nhân viên của dự án này làm TimeSheet
            const allStaffInProject = project.projectStaff;

            // Tạo chi tiết công việc (Details) cho từng người
            const detailsScenario1 = allStaffInProject.map((staffId, index) => ({
                workingItemTitle: index % 2 === 0 ? 'Phát triển Backend API' : 'Thiết kế giao diện Frontend',
                employee: staffId
            }));

            timeSheetData.push({
                project: project._id,
                timeSheetStaff: allStaffInProject, // Mảng ID nhân viên
                workingDate: new Date('2025-12-10'),
                startTime: new Date('2025-12-10T08:00:00'),
                endTime: new Date('2025-12-10T17:00:00'),
                priority: 3, // Cao
                description: `Triển khai Sprint 1 cho dự án ${project.name}`,
                details: detailsScenario1
            });

            // --- Kịch bản 2: Chấm công lẻ cho 1 nhân viên trong dự án (nếu dự án có người) ---
            const singleStaff = [project.projectStaff[0]]; // Lấy người đầu tiên

            timeSheetData.push({
                project: project._id,
                timeSheetStaff: singleStaff,
                workingDate: new Date('2025-12-11'),
                startTime: new Date('2025-12-11T09:00:00'),
                endTime: new Date('2025-12-11T12:00:00'), // Làm nửa buổi
                priority: 2, // Trung bình
                description: `Họp team định kỳ dự án ${project.code}`,
                details: [{
                    workingItemTitle: 'Báo cáo tiến độ tuần',
                    employee: singleStaff[0]
                }]
            });
        }

        // 4. Insert vào database
        if (timeSheetData.length > 0) {
            const createdTimeSheets = await TimeSheet.insertMany(timeSheetData);
            console.log(`✅ Seeded ${createdTimeSheets.length} TimeSheets successfully!`);
        } else {
            console.log('⚠️  No TimeSheets created (Check if Projects have Staff).');
        }

        await mongoose.connection.close();
        console.log('\n✅ Database connection closed');
        process.exit(0);

    } catch (error) {
        console.error('❌ Error seeding TimeSheets:', error);
        await mongoose.connection.close();
        process.exit(1);
    }
};

// Cho phép chạy trực tiếp
if (require.main === module) {
    seedTimeSheets();
}

module.exports = seedTimeSheets;
const mongoose = require('mongoose');
require('dotenv').config();
const connectDB = require('../config/database');
const Project = require('../models/Project');
const Staff = require('../models/Staff');

const seedProjects = async () => {
    try {
        await connectDB();
        console.log('✅ Connected to MongoDB (Project Seed)');

        // 1. Xóa dữ liệu cũ để tránh trùng lặp
        await Project.deleteMany({});
        console.log('🗑️  Cleared existing project data');

        // 2. Lấy danh sách Staff hiện có để gán vào dự án
        const staffList = await Staff.find();

        if (staffList.length === 0) {
            console.error('❌ No staff found! Please run seedStaff first.');
            process.exit(1);
        }

        console.log(`ℹ️  Found ${staffList.length} staff members available for projects.`);

        // 3. Tạo dữ liệu dự án mẫu
        // Giả sử staffList[0] là A, [1] là B, v.v... theo thứ tự tạo
        const projectData = [
            {
                name: 'Hệ thống Quản lý ERP',
                code: 'PROJ-ERP-2025',
                description: 'Xây dựng hệ thống quản lý tài nguyên doanh nghiệp tổng thể.',
                // Gán nhân viên: A và B
                projectStaff: [
                    staffList[0]?._id,
                    staffList[1]?._id
                ].filter(id => id) // Lọc bỏ nếu undefined
            },
            {
                name: 'Website Thương mại điện tử',
                code: 'PROJ-WEB-001',
                description: 'Nền tảng bán hàng trực tuyến tích hợp cổng thanh toán.',
                // Gán nhân viên: C
                projectStaff: [
                    staffList[2]?._id
                ].filter(id => id)
            },
            {
                name: 'Ứng dụng Mobile App CSKH',
                code: 'PROJ-APP-002',
                description: 'App chăm sóc khách hàng trên nền tảng iOS và Android.',
                // Gán nhân viên: A, D, E
                projectStaff: [
                    staffList[0]?._id,
                    staffList[3]?._id,
                    staffList[4]?._id
                ].filter(id => id)
            },
            {
                name: 'Nâng cấp Hạ tầng Server',
                code: 'PROJ-INFRA-003',
                description: 'Di chuyển hệ thống sang Cloud AWS.',
                // Dự án chưa có nhân viên nào
                projectStaff: []
            }
        ];

        // 4. Insert vào database
        const projects = await Project.insertMany(projectData);
        console.log(`✅ Seeded ${projects.length} projects successfully!`);

        // Log ra để kiểm tra
        console.log('\n--- Project Details ---');
        projects.forEach(p => {
            console.log(`Name: ${p.name} | Code: ${p.code} | Staff Count: ${p.projectStaff.length}`);
        });

        await mongoose.connection.close();
        console.log('\n✅ Database connection closed');
        process.exit(0);

    } catch (error) {
        console.error('❌ Error seeding projects:', error);
        await mongoose.connection.close();
        process.exit(1);
    }
};

// Cho phép chạy trực tiếp: node seed/seedProjects.js
if (require.main === module) {
    seedProjects();
}

module.exports = seedProjects;
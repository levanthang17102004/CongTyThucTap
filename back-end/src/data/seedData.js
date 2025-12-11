const mongoose = require('mongoose');
const Staff = require('../models/Staff');
const Project = require('../models/Project');


mongoose.connect('mongodb://127.0.0.1:27017/yourDB', {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
    .then(() => console.log('MongoDB connected'))
    .catch(err => console.log(err));

const staffs = [
    { lastName: "Nguyen", firstName: "An", gender: "Male", email: "an.nguyen@example.com", phoneNumber: "0901234567" },
    { lastName: "Tran", firstName: "Binh", gender: "Male", email: "binh.tran@example.com", phoneNumber: "0902345678" },
    { lastName: "Le", firstName: "Hoa", gender: "Female", email: "hoa.le@example.com", phoneNumber: "0903456789" }
];

async function seedData() {
    try {
        // Xóa dữ liệu cũ
        await Staff.deleteMany({});
        await Project.deleteMany({});

        // Thêm Staff
        const createdStaffs = await Staff.insertMany(staffs);
        console.log('Staffs created:', createdStaffs);

        // Lấy _id của các Staff
        const staffIds = createdStaffs.map(s => s._id);

        // Tạo Project
        const projects = [
            {
                name: "Project Alpha",
                code: "PA001",
                description: "Dự án Alpha thử nghiệm",
                projectStaff: [staffIds[0], staffIds[1]] // nhân viên 1 & 2
            },
            {
                name: "Project Beta",
                code: "PB002",
                description: "Dự án Beta",
                projectStaff: [staffIds[1], staffIds[2]] // nhân viên 2 & 3
            }
        ];

        const createdProjects = await Project.insertMany(projects);
        console.log('Projects created:', createdProjects);

        mongoose.disconnect();
    } catch (err) {
        console.error(err);
    }
}

seedData();

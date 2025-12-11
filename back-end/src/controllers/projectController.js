const Project = require('../models/Project');
const Staff = require('../models/Staff'); // Import nếu cần kiểm tra tồn tại

// 1. Tạo dự án mới
exports.createProject = async (req, res) => {
    try {
        const { name, code, description, projectStaff } = req.body;

        // Kiểm tra trùng mã dự án
        const existingProject = await Project.findOne({ code });
        if (existingProject) {
            return res.status(400).json({ message: 'Mã dự án đã tồn tại' });
        }

        const newProject = await Project.create({
            name,
            code,
            description,
            projectStaff // Mảng chứa các Staff ID: ["65f...", "65e..."]
        });

        res.status(201).json(newProject);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// 2. Lấy tất cả dự án (Có hiển thị thông tin nhân viên)
exports.getAllProjects = async (req, res) => {
    try {
        const projects = await Project.find()
            .populate({
                path: 'projectStaff',
                select: 'displayName email department phoneNumber' // Chỉ lấy các trường cần thiết của Staff
            })
            .sort({ createdAt: -1 }); // Mới nhất lên đầu

        res.status(200).json(projects);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// 3. Lấy chi tiết một dự án
exports.getProjectById = async (req, res) => {
    try {
        const project = await Project.findById(req.params.id)
            .populate('projectStaff', 'displayName email avatar position'); // Populate đầy đủ hơn nếu cần

        if (!project) {
            return res.status(404).json({ message: 'Không tìm thấy dự án' });
        }
        res.status(200).json(project);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// 4. Cập nhật dự án (Bao gồm cả thêm/bớt nhân viên)
exports.updateProject = async (req, res) => {
    try {
        const { name, code, description, projectStaff } = req.body;

        const updatedProject = await Project.findByIdAndUpdate(
            req.params.id,
            { name, code, description, projectStaff },
            { new: true, runValidators: true } // Trả về data mới sau khi update
        ).populate('projectStaff', 'displayName email');

        if (!updatedProject) {
            return res.status(404).json({ message: 'Không tìm thấy dự án' });
        }

        res.status(200).json(updatedProject);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// 5. Xóa dự án
exports.deleteProject = async (req, res) => {
    try {
        const project = await Project.findByIdAndDelete(req.params.id);
        if (!project) {
            return res.status(404).json({ message: 'Không tìm thấy dự án' });
        }
        res.status(200).json({ message: 'Đã xóa dự án thành công' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
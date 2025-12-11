const Ethnics = require('../models/Ethnics');

// --- 1. Lấy danh sách (Có phân trang & Tìm kiếm) ---
const getAllEthnics = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 1000;
    const skip = (page - 1) * limit;

    // Lấy từ khóa tìm kiếm (nếu có)
    const search = req.query.search ? req.query.search.trim() : '';

    // Tạo query: Tìm theo Tên HOẶC Mã
    let query = {};
    if (search) {
      query = {
        $or: [
          { name: { $regex: search, $options: 'i' } },
          { code: { $regex: search, $options: 'i' } }
        ]
      };
    }

    const total = await Ethnics.countDocuments(query);
    const ethnics = await Ethnics.find(query)
      .sort({ name: 1 }) // Sắp xếp A-Z
      .skip(skip)
      .limit(limit);

    const totalPages = Math.ceil(total / limit);

    res.json({
      success: true,
      data: ethnics,
      total,
      page,
      limit,
      totalPages
    });
  } catch (error) {
    next(error);
  }
};

// --- 2. Lấy chi tiết 1 Dân tộc theo ID ---
const getEthnicById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const ethnic = await Ethnics.findById(id);

    if (!ethnic) {
      const error = new Error('Không tìm thấy dân tộc này.');
      error.status = 404;
      throw error;
    }

    res.json({ success: true, data: ethnic });
  } catch (error) {
    next(error);
  }
};

// --- 3. Thêm mới Dân tộc ---
const createEthnic = async (req, res, next) => {
  try {
    let { name, code, description } = req.body;

    // Validate bắt buộc
    if (!name) {
      const error = new Error('Tên dân tộc là bắt buộc.');
      error.status = 400;
      throw error;
    }

    // Chuẩn hóa dữ liệu
    name = name.trim();
    // Xử lý code: Nếu rỗng -> null (để tận dụng sparse index)
    code = (code && code.trim() !== '') ? code.trim().toUpperCase() : null;

    // Kiểm tra trùng TÊN
    const existName = await Ethnics.findOne({
      name: { $regex: new RegExp(`^${name}$`, 'i') }
    });
    if (existName) {
      const error = new Error(`Dân tộc "${name}" đã tồn tại.`);
      error.status = 409;
      throw error;
    }

    // Kiểm tra trùng MÃ (nếu có nhập mã)
    if (code) {
      const existCode = await Ethnics.findOne({ code: code });
      if (existCode) {
        const error = new Error(`Mã dân tộc "${code}" đã tồn tại.`);
        error.status = 409;
        throw error;
      }
    }

    // Tạo mới
    const newEthnic = new Ethnics({
      name,
      code,
      description: description ? description.trim() : ''
    });

    await newEthnic.save();

    res.status(201).json({
      success: true,
      message: 'Thêm dân tộc thành công!',
      data: newEthnic
    });
  } catch (error) {
    // Bắt lỗi duplicate từ MongoDB (phòng hờ)
    if (error.code === 11000) {
      const field = Object.keys(error.keyValue)[0];
      const message = field === 'name' ? 'Tên dân tộc đã tồn tại.' : 'Mã dân tộc đã tồn tại.';
      return res.status(409).json({ success: false, message });
    }
    next(error);
  }
};

// --- 4. Cập nhật Dân tộc ---
const updateEthnic = async (req, res, next) => {
  try {
    const { id } = req.params;
    let { name, code, description } = req.body;

    const ethnic = await Ethnics.findById(id);
    if (!ethnic) {
      const error = new Error('Không tìm thấy dân tộc.');
      error.status = 404;
      throw error;
    }

    // 1. Update Name (Check trùng)
    if (name) {
      name = name.trim();
      if (name.toLowerCase() !== ethnic.name.toLowerCase()) {
        const duplicateName = await Ethnics.findOne({
          name: { $regex: new RegExp(`^${name}$`, 'i') },
          _id: { $ne: id }
        });

        if (duplicateName) {
          const error = new Error(`Tên dân tộc "${name}" đã được sử dụng.`);
          error.status = 409;
          throw error;
        }
        ethnic.name = name;
      }
    }

    // 2. Update Code (Check trùng)
    if (code !== undefined) {
      const normalizedCode = (code && code.trim() !== '') ? code.trim().toUpperCase() : null;

      if (normalizedCode !== ethnic.code) {
        if (normalizedCode) {
          const duplicateCode = await Ethnics.findOne({
            code: normalizedCode,
            _id: { $ne: id }
          });

          if (duplicateCode) {
            const error = new Error(`Mã dân tộc "${normalizedCode}" đã được sử dụng.`);
            error.status = 409;
            throw error;
          }
        }
        ethnic.code = normalizedCode;
      }
    }

    // 3. Update Description
    if (description !== undefined) {
      ethnic.description = description.trim();
    }

    const updatedEthnic = await ethnic.save();

    res.json({
      success: true,
      message: 'Cập nhật thành công!',
      data: updatedEthnic
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ success: false, message: 'Dữ liệu bị trùng lặp.' });
    }
    next(error);
  }
};

// --- 5. Xóa Dân tộc ---
const deleteEthnic = async (req, res, next) => {
  try {
    const { id } = req.params;

    // Lưu ý: Nên kiểm tra xem có nhân viên nào thuộc dân tộc này không trước khi xóa
    // const isUsed = await Staff.exists({ ethnics: id });

    const deletedEthnic = await Ethnics.findByIdAndDelete(id);

    if (!deletedEthnic) {
      const error = new Error('Không tìm thấy dữ liệu để xóa.');
      error.status = 404;
      throw error;
    }

    res.json({
      success: true,
      message: 'Xóa dân tộc thành công!',
      data: deletedEthnic
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllEthnics,
  getEthnicById,
  createEthnic,
  updateEthnic,
  deleteEthnic
};
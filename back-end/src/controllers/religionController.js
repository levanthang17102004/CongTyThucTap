const Religion = require('../models/Religion');

// --- 1. Lấy danh sách (Có phân trang & tìm kiếm theo Tên hoặc Mã) ---
const getAllReligions = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 1000;
    const skip = (page - 1) * limit;

    // Lấy từ khóa tìm kiếm
    const search = req.query.search ? req.query.search.trim() : '';

    // Tạo query tìm kiếm: Tìm trong Name HOẶC Code
    let query = {};
    if (search) {
      query = {
        $or: [
          { name: { $regex: search, $options: 'i' } },
          { code: { $regex: search, $options: 'i' } }
        ]
      };
    }

    const total = await Religion.countDocuments(query);
    const religions = await Religion.find(query)
      .sort({ name: 1 }) // Sắp xếp tên A-Z
      .skip(skip)
      .limit(limit);

    const totalPages = Math.ceil(total / limit);

    res.json({
      success: true,
      data: religions,
      total,
      page,
      limit,
      totalPages
    });
  } catch (error) {
    next(error);
  }
};

// --- 2. Lấy chi tiết 1 bản ghi ---
const getReligionById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const religion = await Religion.findById(id);

    if (!religion) {
      const error = new Error('Không tìm thấy dữ liệu.');
      error.status = 404;
      throw error;
    }

    res.json({ success: true, data: religion });
  } catch (error) {
    next(error);
  }
};

// --- 3. Thêm mới ---
const createReligion = async (req, res, next) => {
  try {
    let { name, code, description } = req.body;

    // 1. Validate bắt buộc
    if (!name) {
      const error = new Error('Tên tôn giáo là bắt buộc.');
      error.status = 400;
      throw error;
    }

    // 2. Chuẩn hóa dữ liệu
    name = name.trim();
    // Xử lý code: Nếu rỗng thì gán null để tận dụng index sparse (tránh lỗi trùng chuỗi rỗng)
    code = (code && code.trim() !== '') ? code.trim().toUpperCase() : null;

    // 3. Kiểm tra trùng TÊN
    const existName = await Religion.findOne({
      name: { $regex: new RegExp(`^${name}$`, 'i') }
    });
    if (existName) {
      const error = new Error(`Tên tôn giáo "${name}" đã tồn tại.`);
      error.status = 409;
      throw error;
    }

    // 4. Kiểm tra trùng MÃ (chỉ check nếu có nhập mã)
    if (code) {
      const existCode = await Religion.findOne({ code: code });
      if (existCode) {
        const error = new Error(`Mã tôn giáo "${code}" đã tồn tại.`);
        error.status = 409;
        throw error;
      }
    }

    // 5. Tạo mới
    const newReligion = new Religion({
      name,
      code,
      description: description ? description.trim() : ''
    });

    await newReligion.save();

    res.status(201).json({
      success: true,
      message: 'Thêm mới thành công!',
      data: newReligion
    });
  } catch (error) {
    // Bắt lỗi validation của Mongoose (phòng hờ)
    if (error.code === 11000) {
      const field = Object.keys(error.keyValue)[0];
      const message = field === 'name' ? 'Tên tôn giáo đã tồn tại.' : 'Mã tôn giáo đã tồn tại.';
      return res.status(409).json({ success: false, message });
    }
    next(error);
  }
};

// --- 4. Cập nhật ---
const updateReligion = async (req, res, next) => {
  try {
    const { id } = req.params;
    let { name, code, description } = req.body;

    const religion = await Religion.findById(id);
    if (!religion) {
      const error = new Error('Không tìm thấy bản ghi.');
      error.status = 404;
      throw error;
    }

    // 1. Xử lý update Name (Check trùng với người KHÁC)
    if (name) {
      name = name.trim();
      if (name.toLowerCase() !== religion.name.toLowerCase()) {
        const duplicateName = await Religion.findOne({
          name: { $regex: new RegExp(`^${name}$`, 'i') },
          _id: { $ne: id }
        });

        if (duplicateName) {
          const error = new Error(`Tên "${name}" đã được sử dụng.`);
          error.status = 409;
          throw error;
        }
        religion.name = name;
      }
    }

    // 2. Xử lý update Code (Check trùng với người KHÁC)
    // Lưu ý: Nếu gửi code rỗng -> Muốn xóa code cũ -> Gán null
    if (code !== undefined) {
      const normalizedCode = (code && code.trim() !== '') ? code.trim().toUpperCase() : null;

      // Nếu code mới khác code cũ (hoặc từ có thành không, từ không thành có)
      if (normalizedCode !== religion.code) {
        // Nếu code mới không phải null, phải check trùng
        if (normalizedCode) {
          const duplicateCode = await Religion.findOne({
            code: normalizedCode,
            _id: { $ne: id }
          });

          if (duplicateCode) {
            const error = new Error(`Mã "${normalizedCode}" đã được sử dụng.`);
            error.status = 409;
            throw error;
          }
        }
        religion.code = normalizedCode;
      }
    }

    // 3. Update Description
    if (description !== undefined) {
      religion.description = description.trim();
    }

    const updatedReligion = await religion.save();

    res.json({
      success: true,
      message: 'Cập nhật thành công!',
      data: updatedReligion
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ success: false, message: 'Dữ liệu bị trùng lặp.' });
    }
    next(error);
  }
};

// --- 5. Xóa ---
const deleteReligion = async (req, res, next) => {
  try {
    const { id } = req.params;

    // Note: Tại đây nên check xem có Staff nào đang dùng religion này không trước khi xóa
    // const isUsed = await Staff.exists({ religion: id }); ...

    const deletedReligion = await Religion.findByIdAndDelete(id);

    if (!deletedReligion) {
      const error = new Error('Không tìm thấy dữ liệu để xóa.');
      error.status = 404;
      throw error;
    }

    res.json({
      success: true,
      message: 'Xóa thành công!',
      data: deletedReligion
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllReligions,
  getReligionById,
  createReligion,
  updateReligion,
  deleteReligion
};